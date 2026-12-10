// Mathe › Brüche (Klasse 5, Kernlehrplan NRW UV 5.9): Anteile erkennen, Bruchteil und Ganzes berechnen.
(() => {
  const { rand, pick, shuffle, svg, frac } = UI;

  // Anteil als Bild: Kreis (Tortenstücke) oder Streifen, k von n Teilen gefärbt
  function picture(k, n) {
    const W = 220, H = 150;
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'shape' });
    const colored = new Set(UI.sample([...Array(n).keys()], k));
    if (Math.random() < 0.5) {
      const cx = W / 2, cy = H / 2, r = 64;
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
        const p = (a, rr = r) => `${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)}`;
        const d = n === 1 ? '' : `M ${cx} ${cy} L ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)} Z`;
        s.append(svg('path', { d, class: colored.has(i) ? 'part on' : 'part' }));
      }
    } else {
      const w = 200 / n;
      for (let i = 0; i < n; i++) s.append(svg('rect', { x: 10 + i * w, y: 45, width: w, height: 60, class: colored.has(i) ? 'part on' : 'part' }));
    }
    return s;
  }

  function erkennen(ctx) {
    const n = pick([2, 3, 4, 5, 6, 8, 10]);
    const k = rand(1, n - 1);
    // typische Verwechslungen: Rest statt Anteil, Anteil zu Rest, ein Teil zu viel/zu wenig
    const wrong = [[n - k, n], [k, n - k], [k, n + 1], [k + 1, n], [k - 1, n], [k, n - 1]]
      .filter(([a, b]) => a > 0 && a < b && !(a === k && b === n));
    const options = [[k, n]];
    for (const w of shuffle(wrong)) if (options.length < 4 && !options.some(o => o[0] === w[0] && o[1] === w[1])) options.push(w);
    return {
      prompt: ctx.lang === 'de' ? 'Welcher Anteil ist gefärbt?' : 'What fraction is coloured?',
      visual: () => picture(k, n),
      answer: `${k}/${n}`, answerLabel: frac(k, n),
      choices: shuffle(options).map(([a, b]) => ({ label: UI.fracEl(a, b), value: `${a}/${b}` })),
      key: `${k}/${n}`, review: `${frac(k, n)}: ${k} ${ctx.lang === 'de' ? 'von' : 'of'} ${n}`,
    };
  }

  // Größen, deren Ganzes sich gut teilen lässt
  const UNITS = [
    { de: '€', en: '€', max: 60 }, { de: 'm', en: 'm', max: 100 }, { de: 'kg', en: 'kg', max: 40 },
    { de: 'Kinder', deOf: 'Kindern', en: 'children', max: 32 }, { de: 'min', en: 'min', fixed: 60 }, { de: 'cm', en: 'cm', max: 100 },
  ];

  function wholeAndPart(noFixed) {
    const u = pick(noFixed ? UNITS.filter(x => !x.fixed) : UNITS);
    let n, whole;
    if (u.fixed) { n = pick([2, 3, 4, 5, 6, 10, 12]); whole = u.fixed; } else {
      n = pick([2, 3, 4, 5, 6, 8, 10]);
      whole = n * rand(2, Math.floor(u.max / n));
    }
    const k = rand(1, n - 1);
    return { u, n, k, whole, part: (whole / n) * k };
  }

  function bruchteil(ctx) {
    const { u, n, k, whole, part } = wholeAndPart();
    const unit = u[ctx.lang === 'de' ? 'de' : 'en'];
    const of = ctx.lang === 'de' ? 'von' : 'of';
    const unitOf = ctx.lang === 'de' && u.deOf ? u.deOf : unit;
    return { text: `${frac(k, n)} ${of} ${whole} ${unitOf} = ? ${unit}`, answer: part, key: `${k}/${n}${whole}${unit}` };
  }

  function ganzes(ctx) {
    const { u, n, k, whole, part } = wholeAndPart(true);
    const unit = u[ctx.lang === 'de' ? 'de' : 'en'];
    const of = ctx.lang === 'de' ? 'von' : 'of';
    const unitOf = ctx.lang === 'de' && u.deOf ? u.deOf : unit;
    return { text: `${frac(k, n)} ${of} ? ${unitOf} = ${part} ${unit}`, answer: whole, key: `g${k}/${n}${whole}${unit}` };
  }

  Quiz.register('mathe', 'brueche', {
    round: 10,
    speedBonus: { ms: 10000, points: 5 },
    modes: [
      { id: 'erkennen', icon: '🍕', points: 10, next: erkennen,
        title: { de: 'Anteile erkennen', en: 'Recognise fractions' },
        desc: { de: 'Welcher Teil ist gefärbt?', en: 'Which part is coloured?' } },
      { id: 'bruchteil', icon: '✂️', points: 15, next: bruchteil,
        title: { de: 'Bruchteil berechnen', en: 'Fraction of an amount' },
        desc: { de: '³⁄₄ von 20 € = ?', en: '³⁄₄ of €20 = ?' } },
      { id: 'ganzes', icon: '🧩', points: 20, next: ganzes,
        title: { de: 'Das Ganze finden', en: 'Find the whole' },
        desc: { de: '³⁄₄ von ? € = 15 €', en: '³⁄₄ of €? = €15' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
