(() => {
  const APP_VERSION = 17; // bei jeder Veröffentlichung erhöhen (auch ?v= in index.html)

  const $ = id => document.getElementById(id);
  const { el } = UI;
  const storedLang = Store.get('lang');
  let lang = storedLang ? (storedLang === 'de' ? 'de' : 'en')
    : ((navigator.language || '').toLowerCase().startsWith('de') ? 'de' : 'en');

  const t = (key, vars = {}) => String(I18N[lang][key] ?? key).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');
  const L = obj => (obj && (obj[lang] ?? obj.de)) || ''; // Text aus { de, en }
  const fmt = n => UI.fmt(n, lang);

  let route = { subject: null, program: null };
  let active = null;                  // laufendes Programm { module }
  let player = Online.getPlayer();    // { id, name } oder null (Gast)
  let boardTab = 'all';

  // ---------- Punkte je Fach ----------
  // Zwischenspeicher je Spieler bzw. Gast: { mathe: 120, … }. Für Spieler zählt der Server (+ noch nicht gesendete Runden).
  const pointsKey = () => `points.${player ? player.id : 'guest'}`;
  const getPoints = () => Store.get(pointsKey(), {});
  const subjectPoints = id => getPoints()[id] || 0;
  const totalPoints = () => Object.values(getPoints()).reduce((a, b) => a + b, 0);

  function addPoints(subject, n) {
    const p = getPoints();
    p[subject] = (p[subject] || 0) + n;
    Store.set(pointsKey(), p);
    renderPoints();
  }

  async function syncPoints() {
    if (!player) return;
    const id = player.id;
    try {
      const server = await Online.myPoints(id);
      if (!player || player.id !== id) return;
      const merged = {};
      for (const s of SF.subjects) merged[s.id] = (server[s.id] || 0) + Online.pendingPoints(id, s.id);
      for (const [k, v] of Object.entries(server)) if (!(k in merged)) merged[k] = v;
      Store.set(pointsKey(), merged);
      renderPoints();
    } catch (err) {
      console.warn('Schoolfrens: points sync failed', err);
    }
  }

  function renderPoints() {
    const wrap = $('points');
    wrap.replaceChildren(...SF.subjects.map(s => el('a', {
      class: `chip c-${s.id}${route.subject === s.id ? ' active' : ''}`, href: Router.href(s.id),
      title: `${L(s.title)}: ${t('pointsN', { p: fmt(subjectPoints(s.id)) })}`,
    }, el('span', { 'aria-hidden': 'true', text: s.icon }), el('span', { text: fmt(subjectPoints(s.id)) }))));
    document.querySelectorAll('[data-points]').forEach(n => { n.textContent = t('pointsN', { p: fmt(subjectPoints(n.dataset.points)) }); });
  }

  /** Von Programmen nach jeder Runde aufgerufen. Liefert ein Element für die Ergebnisseite. */
  function reportRound(subject, program, r) {
    if (r.points > 0) addPoints(subject, r.points);
    let status = null;
    if (player && r.total > 0) {
      status = el('p', { class: 'save-status small', text: `⏳ ${t('saving')}` });
      renderPending();
      Online.submitRound(player.id, { subject, program, ...r }).then(res => {
        const text = res.status === 'saved' ? `✓ ${t('saved')}`
          : res.status === 'offline' ? `⚠ ${t('savedLater')}`
            : `✗ ${t('notSaved')}: ${t(res.reason === 'unknown_player' ? 'rejectPlayer' : res.reason === 'implausible' ? 'rejectImplausible' : 'rejectOther')}`;
        status.textContent = text;
        status.className = `save-status small ${res.status}`;
        syncPoints();
      });
    }
    const s = SF.subject(subject);
    return el('div', { class: 'round-info' },
      el('p', {}, `${s.icon} ${L(s.title)}: `, el('strong', { 'data-points': subject, text: t('pointsN', { p: fmt(subjectPoints(subject)) }) })),
      status,
      player ? null : el('p', { class: 'muted small' }, t('guestHint'), ' ',
        el('button', { type: 'button', class: 'link', text: t('createPlayer'), onclick: openPlayerDialog })),
    );
  }

  /** Kopfzeile: noch nicht gesendete Runden des Spielers („⏳ 1“). */
  function renderPending() {
    const badge = $('pending-badge');
    const n = player ? Online.pendingCount(player.id) : 0;
    badge.classList.toggle('hidden', n === 0);
    badge.textContent = n ? `⏳ ${n}` : '';
    badge.title = n ? t('pendingN', { n }) : '';
  }

  // ---------- Hilfen ----------
  function tile({ href, icon, title, desc, meta, cls = '', soon = false }) {
    const body = [
      soon ? el('span', { class: 'badge', text: t('soon') }) : null,
      el('span', { class: 'tile-icon', 'aria-hidden': 'true', text: icon }),
      el('span', { class: 'tile-title', text: title }),
      el('span', { class: 'tile-desc', text: desc }),
      meta,
    ];
    return el('a', { class: `tile ${cls}`, href }, ...body);
  }

  function stopProgram() {
    if (!active) return;
    try { active.module.unmount?.(); } catch (e) { console.error(e); }
    active = null;
  }

  function setHead(title, sub, backHref) {
    $('view-title').textContent = title;
    $('view-sub').textContent = sub || '';
    $('view-sub').classList.toggle('hidden', !sub);
    $('btn-back').classList.toggle('hidden', !backHref);
    $('btn-back').dataset.href = backHref || '';
    document.title = route.subject ? `${title} – Schoolfrens` : 'Schoolfrens';
  }

  function setCrumbs(items) {
    const nav = $('crumbs');
    nav.replaceChildren();
    items.forEach((it, i) => {
      if (i) nav.append(el('span', { class: 'sep', text: '›' }));
      nav.append(i === items.length - 1
        ? el('span', { class: 'cur', text: it.label })
        : el('a', { href: it.href, text: it.label }));
    });
  }

  // ---------- Ansichten ----------
  function renderMenu(view) {
    setHead(t('menuTitle'), t('menuSub'), null);
    setCrumbs([]);
    view.append(el('div', { class: 'tiles' }, ...SF.subjects.map(s => tile({
      href: Router.href(s.id), icon: s.icon, title: L(s.title), desc: L(s.desc), cls: `big c-${s.id}`,
      meta: el('span', { class: 'tile-meta', 'data-points': s.id }),
    }))));
  }

  function renderSubject(view, s) {
    setHead(`${s.icon} ${L(s.title)}`, t('subjectSub'), Router.href());
    setCrumbs([{ href: Router.href(), label: t('home') }, { label: L(s.title) }]);
    view.append(el('div', { class: 'tiles' }, ...s.programs.map(p => {
      const ready = !!SF.module(s.id, p.id);
      return tile({
        href: Router.href(s.id, p.id), icon: p.icon, title: L(p.title), desc: L(p.desc),
        cls: `c-${s.id}${ready ? '' : ' soon'}`, soon: !ready,
      });
    })));
  }

  function renderProgram(view, s, p) {
    setHead(`${p.icon} ${L(p.title)}`, L(p.desc), Router.href(s.id));
    setCrumbs([
      { href: Router.href(), label: t('home') },
      { href: Router.href(s.id), label: L(s.title) },
      { label: L(p.title) },
    ]);
    const box = el('div', { class: `program c-${s.id}` });
    view.append(box);

    const module = SF.module(s.id, p.id);
    if (!module) {
      box.append(el('div', { class: 'placeholder' },
        el('span', { class: 'tile-icon', 'aria-hidden': 'true', text: '🚧' }),
        el('h2', { text: t('soonTitle') }),
        el('p', { class: 'muted', text: t('soonText') }),
        el('a', { class: 'secondary', href: Router.href(s.id), text: t('toSubject', { name: L(s.title) }) }),
      ));
      return;
    }
    active = { module };
    const ctx = {
      lang, t, L,
      store: Store.scope(`${s.id}.${p.id}`),
      back: () => Router.go(s.id),
      reportRound: r => reportRound(s.id, p.id, r),
    };
    try { module.mount(box, ctx); } catch (e) {
      console.error(e);
      box.append(el('p', { class: 'error', text: String(e.message || e) }));
    }
  }

  function renderNotFound(view) {
    setHead(t('notFound'), null, Router.href());
    setCrumbs([{ href: Router.href(), label: t('home') }]);
    view.append(el('a', { class: 'primary', href: Router.href(), text: t('toMenu') }));
  }

  function render() {
    stopProgram();
    const view = $('view');
    view.replaceChildren();
    const s = route.subject ? SF.subject(route.subject) : null;
    const p = s && route.program ? SF.program(s.id, route.program) : null;

    if (!route.subject) renderMenu(view);
    else if (!s || (route.program && !p)) renderNotFound(view);
    else if (!p) renderSubject(view, s);
    else renderProgram(view, s, p);
    renderPoints();
    window.scrollTo(0, 0);
  }

  // ---------- Sprache ----------
  function applyTexts() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('[data-i18n-title]').forEach(n => { n.title = t(n.dataset.i18nTitle); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(n => { n.placeholder = t(n.dataset.i18nPlaceholder); });
    document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    $('player-name').textContent = player ? player.name : t('guest');
    renderPending();
  }

  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    Store.set('lang', lang);
    applyTexts();
    render(); // Programme starten neu in der neuen Sprache
    if ($('dlg-board').open) loadBoard();
  }));

  $('btn-back').addEventListener('click', () => { location.hash = $('btn-back').dataset.href || '#/'; });

  // ---------- Spieler ----------
  const dlgPlayer = $('dlg-player');
  function openPlayerDialog() {
    $('player-error').textContent = '';
    $('player-current').classList.toggle('hidden', !player);
    if (player) {
      $('player-current-name').textContent = player.name;
      $('player-code').value = player.id;
    }
    $('input-name').value = '';
    $('input-code').value = '';
    dlgPlayer.showModal();
  }

  function setPlayer(p) {
    player = p;
    applyTexts();
    render();
    syncPoints();
  }

  function errorText(err) {
    if (/name_taken|duplicate/i.test(err.message)) return t('errTaken');
    if (/players_name_check|check constraint/i.test(err.message)) return t('errName');
    if (/unknown_code|invalid input syntax/i.test(err.message)) return t('errCode');
    return t('errNetwork');
  }

  $('btn-player').addEventListener('click', openPlayerDialog);
  $('form-register').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('input-name').value.trim();
    if (name.length < 2 || name.length > 20) { $('player-error').textContent = t('errName'); return; }
    try {
      const p = await Online.register(name);
      dlgPlayer.close();
      setPlayer(p);
    } catch (err) {
      $('player-error').textContent = errorText(err);
    }
  });
  $('form-login').addEventListener('submit', async e => {
    e.preventDefault();
    const code = $('input-code').value.trim();
    if (!code) return;
    try {
      const p = await Online.login(code);
      dlgPlayer.close();
      setPlayer(p);
    } catch (err) {
      $('player-error').textContent = errorText(err);
    }
  });
  $('btn-logout').addEventListener('click', () => {
    Online.clearPlayer();
    dlgPlayer.close();
    setPlayer(null);
  });
  $('btn-copy-code').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(player.id); $('btn-copy-code').textContent = t('copied'); }
    catch (_) { $('player-code').select(); }
    setTimeout(() => { $('btn-copy-code').textContent = t('copy'); }, 1500);
  });

  // ---------- Bestenliste ----------
  const dlgBoard = $('dlg-board');
  function renderBoardTabs() {
    const tabs = [{ id: 'all', label: t('allSubjects') }, ...SF.subjects.map(s => ({ id: s.id, label: `${s.icon} ${L(s.title)}` }))];
    $('board-tabs').replaceChildren(...tabs.map(tb => el('button', {
      type: 'button', class: tb.id === boardTab ? 'active' : null, text: tb.label,
      onclick: () => { boardTab = tb.id; loadBoard(); },
    })));
  }

  async function loadBoard() {
    renderBoardTabs();
    const head = $('board-head');
    const body = $('board-body');
    const status = $('board-status');
    head.replaceChildren(el('tr', {}, ['#', t('name'), t('points'), t('rounds')].map(c => el('th', { text: c }))));
    body.replaceChildren();
    status.textContent = t('boardLoading');
    const tab = boardTab;
    try {
      const rows = await Online.leaderboard(tab === 'all' ? null : tab);
      if (tab !== boardTab) return;
      status.textContent = rows.length ? (player ? '' : t('boardGuest')) : t('boardEmpty');
      body.replaceChildren(...rows.map((r, i) => el('tr', { class: player && r.name === player.name ? 'me' : null },
        [i + 1, r.name, fmt(r.points), fmt(r.rounds)].map(v => el('td', { text: v })))));
    } catch (err) {
      console.warn('Schoolfrens: leaderboard failed', err);
      if (tab === boardTab) status.textContent = t('errNetwork');
    }
  }
  $('btn-board').addEventListener('click', () => {
    if (route.subject && SF.subject(route.subject)) boardTab = route.subject;
    dlgBoard.showModal();
    loadBoard();
  });

  // ---------- Start ----------
  window.addEventListener('online', () => Online.flush().then(ok => { if (ok) syncPoints(); }));
  Online.onQueueChange(renderPending);
  $('footer').textContent = `Schoolfrens v${APP_VERSION}`;
  applyTexts();
  Router.start(r => { route = r; render(); });
  Online.flush().then(() => syncPoints());
})();
