// Spieler und Punkte über Supabase (RPC-Funktionen, siehe supabase/schema.sql).
const Online = (() => {
  const API = `https://${SUPABASE_PROJECT}.supabase.co/rest/v1/rpc/`;
  const PLAYER_KEY = 'school.player';
  // gleicher Spieler wie in den anderen frens-Spielen (gleiche Adresse)
  const SHARED_PLAYER_KEYS = ['fren.player', 'ratne.player', 'snek.player', 'curve.player', 'space.player', 'fren3d.player', 'tank.player'];
  const PENDING_KEY = 'school.pending';
  const RETRY_DELAY = 5500;                // Server erlaubt eine Runde alle 5 Sekunden

  async function rpc(fn, body = {}) {
    const res = await fetch(API + fn, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) {
      let msg = `http_${res.status}`;
      try { msg = JSON.parse(text).message || msg; } catch (_) { /* kein JSON */ }
      throw new Error(msg);
    }
    return text ? JSON.parse(text) : null;
  }

  // ---------- Spieler ----------
  function readPlayer(key) {
    try {
      const p = JSON.parse(localStorage.getItem(key));
      return p && p.id && p.name ? { id: p.id, name: p.name } : null;
    } catch (_) {
      return null;
    }
  }

  function getPlayer() {
    const own = readPlayer(PLAYER_KEY);
    if (own) return own;
    if (localStorage.getItem(PLAYER_KEY) === 'guest') return null;
    for (const key of SHARED_PLAYER_KEYS) {
      const shared = readPlayer(key);
      if (shared) { setPlayer(shared); return shared; }
    }
    return null;
  }
  const setPlayer = p => localStorage.setItem(PLAYER_KEY, JSON.stringify(p));
  /** Abmelden: bewusst als Gast (andere Spiele nicht wieder übernehmen). */
  const clearPlayer = () => localStorage.setItem(PLAYER_KEY, 'guest');

  async function register(name) {
    const id = await rpc('register_player', { p_name: name });
    const player = { id, name };
    setPlayer(player);
    return player;
  }

  async function login(code) {
    const name = await rpc('school_player', { p_player: code });
    if (!name) throw new Error('unknown_code');
    const player = { id: code, name };
    setPlayer(player);
    return player;
  }

  /** Punkte je Fach: { mathe: 120, … } */
  async function myPoints(id) {
    const rows = await rpc('school_my_points', { p_player: id }) || [];
    const out = {};
    for (const r of rows) out[r.subject] = Number(r.points) || 0;
    return out;
  }

  /** subject = null → Gesamtpunkte */
  const leaderboard = (subject = null, limit = 20) =>
    rpc('school_leaderboard', { p_subject: subject, p_limit: limit });

  // ---------- Runden mit Warteschlange (falls offline oder zu schnell) ----------
  const readPending = () => {
    try { return JSON.parse(localStorage.getItem(PENDING_KEY)) || []; } catch (_) { return []; }
  };
  const writePending = list => localStorage.setItem(PENDING_KEY, JSON.stringify(list));
  const pendingPoints = (playerId, subject) => readPending()
    .filter(e => e.player === playerId && e.subject === subject)
    .reduce((sum, e) => sum + e.points, 0);

  const pendingCount = playerId => readPending().filter(e => e.player === playerId).length;

  // Ergebnis je Runde (für die Anzeige auf der Ergebnisseite):
  // { status: 'saved' } | { status: 'rejected', reason } | { status: 'offline' }
  const waiting = new Map();   // Runden-ID → resolve
  const listeners = new Set(); // werden nach jedem Durchlauf aufgerufen (z. B. Anzeige „1 Runde wartet“)
  const settle = (id, result) => { const done = waiting.get(id); if (done) { waiting.delete(id); done(result); } };
  const REJECT = /implausible|unknown_player|foreign key|violates|invalid input/i;

  let flushing = null;

  /** Überträgt alle offenen Runden. true, wenn die Warteschlange danach leer ist. */
  // Wichtig: flushing erst über .finally() zurücksetzen. Ein try/finally im async-Block lief bei leerer
  // Warteschlange synchron durch, bevor flushing gesetzt war – danach blieb flushing für immer belegt
  // und keine Runde wurde mehr gesendet (Fehler bis v15).
  function flush() {
    if (!flushing) {
      flushing = sendQueue().finally(() => {
        flushing = null;
        listeners.forEach(fn => fn());
      });
    }
    return flushing;
  }

  async function sendQueue() {
    let list = readPending();
    while (list.length) {
      const e = list[0];
      let result = { status: 'saved' };
      try {
        await rpc('school_submit_round', {
          p_player: e.player, p_subject: e.subject, p_program: e.program,
          p_correct: e.correct, p_total: e.total, p_points: e.points, p_duration_ms: e.duration,
        });
      } catch (err) {
        if (err.message === 'too_fast') { await new Promise(r => setTimeout(r, RETRY_DELAY)); continue; }
        if (!REJECT.test(err.message)) {
          // offline o. Ä.: Runden bleiben in der Warteschlange und werden später erneut gesendet
          for (const w of list) settle(w.id, { status: 'offline' });
          return false;
        }
        console.warn('Schoolfrens: round rejected', err.message);
        result = { status: 'rejected', reason: (err.message.match(REJECT) || [err.message])[0].toLowerCase() };
      }
      list = readPending().slice(1);
      writePending(list);
      settle(e.id, result);
    }
    return true;
  }

  /**
   * Stellt eine Runde in die Warteschlange und sendet sie.
   * @param {{subject, program, correct, total, points, durationMs}} r
   * @returns {Promise<{status: 'saved'|'rejected'|'offline', reason?: string}>}
   */
  function submitRound(playerId, r) {
    const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    writePending([...readPending(), {
      id, player: playerId, subject: r.subject, program: r.program, correct: r.correct,
      total: r.total, points: r.points, duration: Math.round(r.durationMs),
    }]);
    const result = new Promise(resolve => waiting.set(id, resolve));
    (async () => {
      // Lief gerade schon ein Durchlauf, kann er die neue Runde verpasst haben → bis zu zweimal nachfassen.
      for (let i = 0; i < 3 && waiting.has(id); i++) {
        const ok = await flush();
        if (!ok) break;
      }
      settle(id, { status: readPending().some(e => e.id === id) ? 'offline' : 'saved' });
    })();
    return result;
  }

  /** fn wird nach jedem Sendeversuch aufgerufen. */
  const onQueueChange = fn => listeners.add(fn);

  return {
    getPlayer, clearPlayer, register, login, myPoints, leaderboard,
    submitRound, pendingPoints, pendingCount, onQueueChange, flush,
  };
})();
