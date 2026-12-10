// Mathe › Umfang & Fläche (Kernlehrplan NRW UV 5.6/5.7): Rechteck und Quadrat, rückwärts rechnen,
// zusammengesetzte Figuren, Flächeneinheiten.
(() => {
  const { rand, pick, svg } = UI;
  const L = (ctx, de, en) => (ctx.lang === 'de' ? de : en);
  const W = 340, H = 200, PADX = 70, PADY = 36;

  // Figur aus Punkten (Einheiten), mit Beschriftungen [x, y, text, anchor]
  function figure(points, labels, w, h) {
    const sc = Math.min((W - 2 * PADX) / w, (H - 2 * PADY) / h);
    const ox = (W - w * sc) / 2, oy = (H - h * sc) / 2;
    const P = ([x, y]) => [ox + x * sc, oy + y * sc];
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'shape' });
    s.append(svg('polygon', { points: points.map(p => P(p).join(',')).join(' '), class: 'fig' }));
    for (const [x, y, text, anchor = 'middle'] of labels) {
      const [px, py] = P([x, y]);
      s.append(svg('text', { x: px, y: py, 'text-anchor': anchor, 'dominant-baseline': 'central', class: 'lbl' }, text));
    }
    return s;
  }

  // Rechteck a × b mit Beschriftung unten (a) und rechts (b); null = „?“
  function rect(a, b, la, lb, center) {
    const off = Math.max(a, b) / 9;
    const labels = [[a / 2, b + off, la]];
    if (lb) labels.push([a + off * 0.6, b / 2, lb, 'start']);
    if (center) labels.push([a / 2, b / 2, center]);
    return figure([[0, 0], [a, 0], [a, b], [0, b]], labels, a, b);
  }

  function dims(square) {
    const a = rand(2, 14);
    let b = square ? a : rand(2, 11);
    if (!square && b === a) b = a > 2 ? a - 1 : a + 1;
    return [a, b];
  }

  const kind = (ctx, square) => (square ? L(ctx, 'Quadrat', 'Square') : L(ctx, 'Rechteck', 'Rectangle'));

  function umfang(ctx) {
    const square = Math.random() < 0.3;
    const [a, b] = dims(square);
    return {
      visual: () => rect(a, b, `${a} cm`, square ? '' : `${b} cm`),
      text: `${kind(ctx, square)}: u = ? cm`, answer: 2 * (a + b), key: `u${a}x${b}`,
      review: `${kind(ctx, square)} ${a} cm × ${b} cm: u = 2 · (${a} + ${b}) = ${2 * (a + b)} cm`,
    };
  }

  function flaeche(ctx) {
    const square = Math.random() < 0.3;
    const [a, b] = dims(square);
    return {
      visual: () => rect(a, b, `${a} cm`, square ? '' : `${b} cm`),
      text: `${kind(ctx, square)}: A = ? cm²`, answer: a * b, key: `A${a}x${b}`,
      review: `${kind(ctx, square)} ${a} cm × ${b} cm: A = ${a} · ${b} = ${a * b} cm²`,
    };
  }

  function rueckwaerts(ctx) {
    const [a, b] = dims(false);
    switch (rand(0, 2)) {
      case 0: return {
        visual: () => rect(a, b, `a = ${a} cm`, 'b = ?', `A = ${a * b} cm²`),
        text: 'b = ? cm', answer: b, key: `rA${a}x${b}`, review: `A = ${a * b} cm², a = ${a} cm → b = ${a * b} : ${a} = ${b} cm`,
      };
      case 1: return {
        visual: () => rect(a, b, `a = ${a} cm`, 'b = ?', `u = ${2 * (a + b)} cm`),
        text: 'b = ? cm', answer: b, key: `ru${a}x${b}`, review: `u = ${2 * (a + b)} cm, a = ${a} cm → b = ${b} cm`,
      };
      default: return {
        visual: () => rect(a, a, 'a = ?', '', `u = ${4 * a} cm`),
        text: `${L(ctx, 'Quadrat', 'Square')}: a = ? cm`, answer: a, key: `rq${a}`, review: `${L(ctx, 'Quadrat', 'Square')}: u = ${4 * a} cm → a = ${4 * a} : 4 = ${a} cm`,
      };
    }
  }

  // L-Form: Rechteck W × H, oben rechts fehlt w × h
  function zusammengesetzt(ctx) {
    const Wd = rand(6, 14), Hd = rand(5, 11);
    const w = rand(2, Wd - 3), h = rand(2, Hd - 3);
    const pts = [[0, 0], [Wd - w, 0], [Wd - w, h], [Wd, h], [Wd, Hd], [0, Hd]];
    const off = Math.max(Wd, Hd) / 9;
    const labels = [
      [Wd / 2, Hd + off, `${Wd} cm`], [-off, Hd / 2, `${Hd} cm`, 'end'],
      [(Wd - w) / 2, -off, `${Wd - w} cm`], [Wd + off * 0.6, (h + Hd) / 2, `${Hd - h} cm`, 'start'],
    ];
    const area = Wd * Hd - w * h;
    return {
      visual: () => figure(pts, labels, Wd, Hd),
      text: 'A = ? cm²', answer: area, key: `L${Wd}${Hd}${w}${h}`,
      review: L(ctx, `L-Form: ${Wd} · ${Hd} − ${w} · ${h} = ${area} cm²`, `L shape: ${Wd} · ${Hd} − ${w} · ${h} = ${area} cm²`),
    };
  }

  // Flächeneinheiten: Umrechnungszahl 100
  const UNITS = ['mm²', 'cm²', 'dm²', 'm²', 'a', 'ha'];
  function einheiten() {
    const i = rand(1, UNITS.length - 1);
    const big = UNITS[i], small = UNITS[i - 1];
    if (Math.random() < 0.5) { const n = rand(2, 30); return { text: `${n} ${big} = ? ${small}`, answer: n * 100, key: `${n}${big}>` }; }
    const n = rand(2, 50);
    return { text: `${n * 100} ${small} = ? ${big}`, answer: n, key: `${n}${big}<` };
  }

  Quiz.register('mathe', 'flaeche', {
    round: 10,
    speedBonus: { ms: 12000, points: 5 },
    modes: [
      { id: 'umfang', icon: '🔲', points: 10, next: umfang,
        title: { de: 'Umfang', en: 'Perimeter' },
        desc: { de: 'u = 2 · a + 2 · b', en: 'p = 2 · a + 2 · b' } },
      { id: 'flaeche', icon: '🟩', points: 10, next: flaeche,
        title: { de: 'Flächeninhalt', en: 'Area' },
        desc: { de: 'A = a · b', en: 'A = a · b' } },
      { id: 'rueckwaerts', icon: '🔄', points: 15, next: rueckwaerts,
        title: { de: 'Rückwärts rechnen', en: 'Working backwards' },
        desc: { de: 'Fehlende Seite finden', en: 'Find the missing side' } },
      { id: 'zusammengesetzt', icon: '🧱', points: 20, next: zusammengesetzt,
        title: { de: 'Zusammengesetzte Figuren', en: 'Composite shapes' },
        desc: { de: 'Zerlegen oder ergänzen', en: 'Split up or fill in' } },
      { id: 'einheiten', icon: '📐', points: 15, next: einheiten,
        title: { de: 'Flächeneinheiten', en: 'Units of area' },
        desc: { de: 'mm², cm², dm², m², a, ha', en: 'mm², cm², dm², m², a, ha' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
