// Noten zeichnen (SVG) und Töne spielen (WebAudio) – ohne Notenschrift, damit es auf allen Geräten gleich aussieht.
//
// Tonhöhen als Stufe im Violinschlüssel: 0 = c' (C4), 1 = d', … 7 = c'' (C5); negativ = darunter.
// Dauern in Sechzehnteln: 16 Ganze, 12 punktierte Halbe, 8 Halbe, 4 Viertel, 2 Achtel, 1 Sechzehntel.
const Music = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const LINE = 12;          // Abstand der Notenlinien
  const HALF = LINE / 2;
  const TOP = 40;           // y der obersten Linie (f'')

  function svg(tag, attrs = {}, ...children) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    children.forEach(c => c && n.append(c));
    return n;
  }

  const y = step => TOP + (10 - step) * HALF;   // Stufe 10 = f'' (oberste Linie), 2 = e' (unterste)

  // ---------- Namen und Tonhöhen ----------
  const LETTERS = { de: ['C', 'D', 'E', 'F', 'G', 'A', 'H'], en: ['C', 'D', 'E', 'F', 'G', 'A', 'B'] };
  const mod = (a, n) => ((a % n) + n) % n;
  const letter = (step, lang) => LETTERS[lang === 'de' ? 'de' : 'en'][mod(step, 7)];

  /** Name mit Oktave: de g', c'' bzw. en G4, C5 */
  function noteName(step, lang) {
    const octave = Math.floor(step / 7);           // 0 = eingestrichen
    if (lang === 'de') {
      const l = letter(step, 'de').toLowerCase();
      return octave < 0 ? l : l + '′'.repeat(octave + 1);
    }
    return letter(step, 'en') + (4 + octave);
  }

  const SCALE = [0, 2, 4, 5, 7, 9, 11];
  const midi = step => 60 + 12 * Math.floor(step / 7) + SCALE[mod(step, 7)];

  // ---------- Zeichnen ----------
  // Violinschlüssel als Pfad (entworfen für Linienabstand 10 mit g'-Linie bei y = 50)
  function clef(x) {
    const s = LINE / 10;
    return svg('g', { transform: `translate(${x} ${TOP - 20 * s}) scale(${s})`, class: 'clef' },
      svg('path', {
        d: 'M 13 80 C 14 86, 22 85, 22 78 L 19 8 C 18 -1, 30 1, 28 14 C 26 26, 11 33, 10 46 C 9 60, 22 66, 30 60 C 37 54, 33 42, 23 42 C 15 43, 14 53, 21 55',
        fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      }),
      svg('circle', { cx: 14.5, cy: 80, r: 3.4, fill: 'currentColor' }));
  }

  function staffLines(width) {
    const g = svg('g', { class: 'staff' });
    for (let s = 2; s <= 10; s += 2) g.append(svg('line', { x1: 4, x2: width - 4, y1: y(s), y2: y(s) }));
    return g;
  }

  function ledgers(x, step) {
    const g = svg('g', { class: 'staff' });
    for (let s = 0; s >= step; s -= 2) g.append(svg('line', { x1: x - 13, x2: x + 13, y1: y(s), y2: y(s) }));
    for (let s = 12; s <= step; s += 2) g.append(svg('line', { x1: x - 13, x2: x + 13, y1: y(s), y2: y(s) }));
    return g;
  }

  /** Note mit Dauer an Position x; ohne value: Ganze Note */
  function note(x, step, value = 16) {
    const g = svg('g', { class: 'note' }, ledgers(x, step));
    const cy = y(step);
    if (value >= 8) {
      // hohler Notenkopf (Ganze/Halbe)
      g.append(svg('ellipse', { cx: x, cy, rx: value === 16 ? 8 : 7, ry: 5.5, transform: value === 16 ? '' : `rotate(-20 ${x} ${cy})`, fill: 'currentColor' }));
      g.append(svg('ellipse', { cx: x, cy, rx: value === 16 ? 4 : 4.6, ry: value === 16 ? 2.8 : 2.4, transform: `rotate(${value === 16 ? 35 : -20} ${x} ${cy})`, class: 'hole' }));
    } else {
      g.append(svg('ellipse', { cx: x, cy, rx: 7, ry: 5, transform: `rotate(-20 ${x} ${cy})`, fill: 'currentColor' }));
    }
    if (value < 16) {
      const up = step < 6;
      const sx = up ? x + 6.2 : x - 6.2;
      const ey = up ? cy - 36 : cy + 36;
      g.append(svg('line', { x1: sx, x2: sx, y1: cy, y2: ey, stroke: 'currentColor', 'stroke-width': 1.8 }));
      const flags = value === 2 ? 1 : value === 1 ? 2 : 0;
      for (let i = 0; i < flags; i++) {
        const fy = up ? ey + i * 9 : ey - i * 9;
        const d = up ? `M ${sx} ${fy} C ${sx + 2} ${fy + 8}, ${sx + 13} ${fy + 12}, ${sx + 8} ${fy + 24}`
                     : `M ${sx} ${fy} C ${sx + 2} ${fy - 8}, ${sx + 13} ${fy - 12}, ${sx + 8} ${fy - 24}`;
        g.append(svg('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round' }));
      }
    }
    if (value === 12 || value === 6) g.append(svg('circle', { cx: x + 12, cy: step % 2 === 0 ? cy - HALF : cy, r: 2.4, fill: 'currentColor' }));
    return g;
  }

  function frame(width) {
    return svg('svg', { viewBox: `0 0 ${width} 130`, width, height: 130, class: 'music', role: 'img' });
  }

  const ACC = { '#': '♯', b: '♭', n: '♮' };

  /** Notenzeile mit Violinschlüssel und Ganzen Noten; Stufe als Zahl oder { step, acc: '#' | 'b' | 'n' } */
  function staff(steps, opts = {}) {
    const gap = opts.gap || 56;
    const width = opts.width || Math.max(170, 90 + steps.length * gap + (steps.some(s => s.acc) ? 20 : 0));
    const s = frame(width);
    s.append(staffLines(width), clef(12));
    steps.forEach((st, i) => {
      const step = typeof st === 'object' ? st.step : st;
      const x = 90 + i * gap + (steps.length === 1 ? 10 : 0) + (st.acc ? 26 : 0);
      if (st.acc) s.append(svg('text', { x: x - 30, y: y(step), 'dominant-baseline': 'central', 'text-anchor': 'middle', class: 'acc' }, document.createTextNode(ACC[st.acc])));
      s.append(note(x, step, 16));
    });
    return s;
  }

  /** Kurze Melodie aus Vierteln mit Bindebogen (legato) oder Staccato-Punkten */
  function phrase(steps, kind) {
    const width = 90 + steps.length * 46 + 20;
    const s = frame(width);
    s.append(staffLines(width), clef(12));
    const xs = steps.map((_, i) => 100 + i * 46);
    steps.forEach((st, i) => {
      s.append(note(xs[i], st, 4));
      if (kind === 'staccato') s.append(svg('circle', { cx: xs[i], cy: y(st) + 13, r: 2.6, fill: 'currentColor' }));
    });
    if (kind === 'legato') {
      const x1 = xs[0], x2 = xs[xs.length - 1];
      const yb = Math.max(...steps.map(y)) + 16;
      s.append(svg('path', { d: `M ${x1} ${yb} Q ${(x1 + x2) / 2} ${yb + 22}, ${x2} ${yb}`, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2 }));
    }
    return s;
  }

  /** Takt: Taktart, Noten mit Dauern (auf g'), am Ende Lücke „?“ für missing Sechzehntel */
  function bar(values, missing, opts = {}) {
    const step = 4;
    const unit = 15;                                   // Breite je Sechzehntel
    const widths = values.map(v => Math.max(30, v * unit / 2 + 16));
    const gapW = missing ? Math.max(48, missing * unit / 2 + 20) : 0;
    const width = 110 + widths.reduce((a, b) => a + b, 0) + gapW + 20;
    const s = frame(width);
    s.append(staffLines(width), clef(12));
    const ts = svg('g', { class: 'timesig' },
      svg('text', { x: 66, y: y(8), 'dominant-baseline': 'central', 'text-anchor': 'middle' }, document.createTextNode(String(opts.beats || 4))),
      svg('text', { x: 66, y: y(4), 'dominant-baseline': 'central', 'text-anchor': 'middle' }, document.createTextNode('4')));
    s.append(ts);
    let x = 104;
    values.forEach((v, i) => { s.append(note(x + 8, step, v)); x += widths[i]; });
    if (missing) {
      s.append(svg('rect', { x: x - 4, y: y(10) - 4, width: gapW - 8, height: y(2) - y(10) + 8, rx: 6, class: 'gap' }));
      s.append(svg('text', { x: x - 4 + (gapW - 8) / 2, y: y(6), 'dominant-baseline': 'central', 'text-anchor': 'middle', class: 'gap-q' }, document.createTextNode('?')));
      x += gapW;
    }
    s.append(svg('line', { x1: width - 14, x2: width - 14, y1: y(10), y2: y(2), class: 'barline' }));
    s.append(svg('line', { x1: width - 8, x2: width - 8, y1: y(10), y2: y(2), class: 'barline thick' }));
    return s;
  }

  /** Einzelne Noten nebeneinander ohne Schlüssel (für Notenwerte), getrennt durch Text */
  function values(items) {
    // items: [{ value } | { text }]
    const widths = items.map(it => (it.text ? 26 + it.text.length * 11 : 48));
    const width = widths.reduce((a, b) => a + b, 0) + 30;
    const s = frame(width);
    let x = 15;
    items.forEach((it, i) => {
      const mid = x + widths[i] / 2;
      if (it.text) s.append(svg('text', { x: mid, y: y(5), 'dominant-baseline': 'central', 'text-anchor': 'middle', class: 'eq' }, document.createTextNode(it.text)));
      else s.append(note(mid - 4, 5, it.value));
      x += widths[i];
    });
    return s;
  }

  // ---------- Töne ----------
  let ac = null;
  const nodes = new Set();
  function ctx() {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }

  /** Spielt Töne: [[stufeOderMidi, startSek, dauerSek, lautstärke?]], midi: true → Werte sind MIDI-Nummern */
  function play(notes, opts = {}) {
    let a;
    try { a = ctx(); } catch (_) { return; }
    const t0 = a.currentTime + 0.05;
    for (const [p, start, dur, vol = 0.25] of notes) {
      const m = opts.midi ? p : midi(p);
      const f = 440 * 2 ** ((m - 69) / 12);
      const gain = a.createGain();
      gain.gain.setValueAtTime(0.0001, t0 + start);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
      gain.connect(a.destination);
      for (const [type, level] of [['triangle', 1], ['sine', 0.5]]) {
        const o = a.createOscillator();
        o.type = type;
        o.frequency.value = f * (type === 'sine' ? 2 : 1);
        const g2 = a.createGain();
        g2.gain.value = level;
        o.connect(g2).connect(gain);
        o.start(t0 + start);
        o.stop(t0 + start + dur + 0.05);
        nodes.add(o);
        o.onended = () => nodes.delete(o);
      }
    }
  }
  function stop() { nodes.forEach(o => { try { o.stop(); } catch (_) { /* schon aus */ } }); nodes.clear(); }

  return { staff, phrase, bar, values, note, noteName, letter, midi, play, stop, LETTERS };
})();
