// Mathe › Größen umrechnen (Klasse 5): Länge, Gewicht, Zeit, Geld. Alle Lösungen ganzzahlig.
(() => {
  const { rand, pick } = UI;

  // Kommazahl in der Sprache der Oberfläche: 2,5 bzw. 2.5
  const dec = (x, ctx) => (ctx.lang === 'de' ? String(x).replace('.', ',') : String(x));

  // Umrechnung in die kleinere Einheit (3 km = ? m), in die größere (4000 g = ? kg)
  // oder mit Komma (2,5 km = ? m). Einheiten: [groß, klein, Faktor]
  function convert(pairs, ctx) {
    const [big, small, f] = pick(pairs);
    const kind = rand(0, 2);
    if (kind === 0) { const a = rand(2, 15); return { text: `${a} ${big} = ? ${small}`, answer: a * f, key: `${a}${big}>` }; }
    if (kind === 1) { const a = rand(2, 15); return { text: `${UI.num(a * f)} ${small} = ? ${big}`, answer: a, key: `${a}${big}<` }; }
    // Kommazahl, nur wenn das Ergebnis ganz bleibt
    const tenth = f >= 10 && f % 10 === 0;
    const a = tenth ? rand(1, 9) + pick([0.5, 0.25 * (f >= 100 ? 1 : 2), 0.1 * rand(1, 9)]) : rand(2, 9);
    const value = Math.round(a * f);
    const shown = Math.round(a * 100) / 100;
    return { text: `${dec(shown, ctx)} ${big} = ? ${small}`, answer: value, key: `${shown}${big}` };
  }

  // Zusammengesetzt: 3 m 25 cm = ? cm
  function mixed(pairs) {
    const [big, small, f] = pick(pairs);
    const a = rand(1, 9), b = rand(1, f - 1);
    return { text: `${a} ${big} ${b} ${small} = ? ${small}`, answer: a * f + b, key: `${a}${big}${b}` };
  }

  const LENGTH = [['km', 'm', 1000], ['m', 'cm', 100], ['m', 'dm', 10], ['dm', 'cm', 10], ['cm', 'mm', 10]];
  const WEIGHT = [['t', 'kg', 1000], ['kg', 'g', 1000], ['g', 'mg', 1000]];

  function laenge(ctx) { return Math.random() < 0.25 ? mixed(LENGTH.filter(p => p[2] > 10)) : convert(LENGTH, ctx); }
  function gewicht(ctx) { return Math.random() < 0.25 ? mixed(WEIGHT) : convert(WEIGHT, ctx); }

  function zeit(ctx) {
    const de = ctx.lang === 'de';
    const u = de ? { h: 'h', min: 'min', s: 's', d: 'd' } : { h: 'h', min: 'min', s: 's', d: 'days' };
    switch (rand(0, 4)) {
      case 0: { const a = rand(2, 12); return { text: `${a} ${u.h} = ? ${u.min}`, answer: a * 60, key: `h${a}` }; }
      case 1: { const a = rand(2, 15); return { text: `${a} ${u.min} = ? ${u.s}`, answer: a * 60, key: `m${a}` }; }
      case 2: { const a = rand(2, 7); return { text: `${a} ${u.d} = ? ${u.h}`, answer: a * 24, key: `d${a}` }; }
      case 3: { const a = rand(1, 5), b = rand(1, 11) * 5; return { text: `${a} ${u.h} ${b} ${u.min} = ? ${u.min}`, answer: a * 60 + b, key: `hm${a}-${b}` }; }
      default: { const a = rand(2, 10); return { text: `${a * 60} ${u.min} = ? ${u.h}`, answer: a, key: `mh${a}` }; }
    }
  }

  function geld(ctx) {
    const euros = rand(1, 49), cents = rand(1, 99);
    const shown = ctx.lang === 'de'
      ? `${euros},${String(cents).padStart(2, '0')} €`
      : `€${euros}.${String(cents).padStart(2, '0')}`;
    if (Math.random() < 0.6) return { text: `${shown} = ? ct`, answer: euros * 100 + cents, key: `e${euros}-${cents}` };
    const whole = rand(2, 90);
    return { text: `${whole * 100} ct = ? €`, answer: whole, key: `c${whole}` };
  }

  Quiz.register('mathe', 'groessen', {
    round: 10,
    speedBonus: { ms: 10000, points: 5 },
    modes: [
      { id: 'laenge', icon: '📏', points: 10, next: laenge,
        title: { de: 'Länge', en: 'Length' },
        desc: { de: 'km, m, dm, cm, mm', en: 'km, m, dm, cm, mm' } },
      { id: 'gewicht', icon: '⚖️', points: 10, next: gewicht,
        title: { de: 'Gewicht', en: 'Weight' },
        desc: { de: 't, kg, g, mg', en: 't, kg, g, mg' } },
      { id: 'zeit', icon: '⏱️', points: 15, next: zeit,
        title: { de: 'Zeit', en: 'Time' },
        desc: { de: 'd, h, min, s', en: 'days, h, min, s' } },
      { id: 'geld', icon: '💶', points: 10, next: geld,
        title: { de: 'Geld', en: 'Money' },
        desc: { de: '€ und ct', en: '€ and cents' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
