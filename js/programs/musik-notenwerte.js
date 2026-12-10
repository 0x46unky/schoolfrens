// Musik › Notenwerte & Rhythmus (Klasse 5): Notenwerte erkennen, umrechnen und 4/4-Takte ergänzen.
(() => {
  const { pick, shuffle } = UI;

  // Dauer in Sechzehnteln → Name
  const VALUES = [16, 12, 8, 4, 2, 1];
  const NAMES = {
    de: { 16: 'Ganze', 12: 'punktierte Halbe', 8: 'Halbe', 4: 'Viertel', 2: 'Achtel', 1: 'Sechzehntel' },
    en: { 16: 'whole', 12: 'dotted half', 8: 'half', 4: 'quarter', 2: 'eighth', 1: 'sixteenth' },
  };
  const name = (v, ctx) => NAMES[ctx.lang === 'de' ? 'de' : 'en'][v];

  function erkennen(ctx) {
    const v = pick(VALUES);
    const choices = VALUES.map(x => ({ label: name(x, ctx), value: x }));
    return {
      prompt: ctx.lang === 'de' ? 'Welcher Notenwert ist das?' : 'Which note value is this?',
      visual: () => Music.values([{ value: v }]),
      answer: v, answerLabel: name(v, ctx), choices, key: `v${v}`,
      review: `${name(v, ctx)}`,
    };
  }

  // Wie viele Viertel dauert eine Halbe? (immer ganzzahlig)
  function rechnen(ctx) {
    let big, small;
    do { big = pick([16, 12, 8, 4]); small = pick([8, 4, 2, 1]); } while (small >= big || big % small);
    const n = big / small;
    const de = ctx.lang === 'de';
    return {
      prompt: de ? `Wie viele ${name(small, ctx)} dauert eine ${name(big, ctx)}?` : `How many ${name(small, ctx)} notes last as long as a ${name(big, ctx)} note?`,
      visual: () => Music.values([{ value: big }, { text: '= ? ×' }, { value: small }]),
      answer: n, key: `${big}/${small}`,
      review: `${name(big, ctx)} = ${n} × ${name(small, ctx)}`,
    };
  }

  // 4/4-Takt mit Lücke: welcher Notenwert fehlt?
  function takt(ctx) {
    const missing = pick([12, 8, 4, 4, 2]);
    let rest = 16 - missing;
    const notes = [];
    while (rest > 0) {
      const options = [8, 4, 4, 2].filter(v => v <= rest);
      const v = pick(options);
      if (v === 2 && rest >= 4) { notes.push(2, 2); rest -= 4; } else { notes.push(v); rest -= v; }
    }
    const fixed = shuffle(notes.filter(v => v !== 2)).concat(notes.filter(v => v === 2)); // Achtel paarweise am Ende
    const choices = [16, 12, 8, 4, 2].map(x => ({ label: name(x, ctx), value: x }));
    return {
      prompt: ctx.lang === 'de' ? 'Welcher Notenwert fehlt im 4/4-Takt?' : 'Which note value completes the 4/4 bar?',
      visual: () => Music.bar(fixed, missing),
      answer: missing, answerLabel: name(missing, ctx), choices, key: fixed.join('-') + missing,
      after: () => {
        const all = [...fixed, missing];
        let t = 0;
        Music.play(all.map(v => { const n = [4, 0.15 * t, v * 0.15 * 0.9]; t += v; return n; }));
      },
      review: `${fixed.map(v => name(v, ctx)).join(' + ')} + ${name(missing, ctx)} = 4/4`,
    };
  }

  Quiz.register('musik', 'notenwerte', {
    round: 10,
    speedBonus: { ms: 6000, points: 5 },
    modes: [
      { id: 'erkennen', icon: '🎵', points: 10, next: erkennen,
        title: { de: 'Notenwerte erkennen', en: 'Recognise note values' },
        desc: { de: 'Ganze, Halbe, Viertel, Achtel …', en: 'Whole, half, quarter, eighth …' } },
      { id: 'rechnen', icon: '🧮', points: 15, next: rechnen,
        title: { de: 'Notenwerte rechnen', en: 'Note value maths' },
        desc: { de: 'Wie viele Viertel dauert eine Halbe?', en: 'How many quarters make a half?' } },
      { id: 'takt', icon: '🥁', points: 20, next: takt,
        title: { de: 'Takte ergänzen', en: 'Complete the bar' },
        desc: { de: 'Welche Note fehlt im 4/4-Takt?', en: 'Which note completes the 4/4 bar?' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
    unmount: () => Music.stop(),
  });
})();
