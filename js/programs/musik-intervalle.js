// Musik › Intervalle (Klasse 5): höher/tiefer, Schritt oder Sprung, Intervalle hören und im Notenbild lesen.
(() => {
  const { rand, pick, sample, shuffle } = UI;

  const NAMES = {
    de: ['Prime', 'Sekunde', 'Terz', 'Quarte', 'Quinte', 'Sexte', 'Septime', 'Oktave'],
    en: ['unison', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'octave'],
  };
  const names = ctx => NAMES[ctx.lang === 'de' ? 'de' : 'en'];
  const de = ctx => ctx.lang === 'de';

  // Zwei Töne nacheinander (Stufen im Violinschlüssel)
  const two = (a, b) => () => Music.play([[a, 0, 0.75], [b, 0.85, 0.9]]);

  function hochTief(ctx) {
    const a = rand(0, 10);
    let b;
    do { b = a + pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); } while (b < -2 || b > 14);
    const up = b > a;
    const choices = [
      { label: de(ctx) ? '⬆️ höher' : '⬆️ higher', value: 'up' },
      { label: de(ctx) ? '⬇️ tiefer' : '⬇️ lower', value: 'down' },
    ];
    return {
      prompt: de(ctx) ? 'Ist der zweite Ton höher oder tiefer?' : 'Is the second note higher or lower?',
      audio: two(a, b), answer: up ? 'up' : 'down', answerLabel: up ? choices[0].label : choices[1].label,
      choices, key: `${a}-${b}`,
      review: `${Music.noteName(a, ctx.lang)} → ${Music.noteName(b, ctx.lang)}: ${up ? choices[0].label : choices[1].label}`,
    };
  }

  function schrittSprung(ctx) {
    const a = rand(0, 9);
    const d = pick([0, 1, -1, 1, -1, 2, -2, 3, -3, 4, 5]);
    const b = a + d;
    const kind = d === 0 ? 'same' : Math.abs(d) === 1 ? 'step' : 'leap';
    const choices = [
      { label: de(ctx) ? 'gleich' : 'same', value: 'same' },
      { label: de(ctx) ? 'Schritt' : 'step', value: 'step' },
      { label: de(ctx) ? 'Sprung' : 'leap', value: 'leap' },
    ];
    const label = choices.find(c => c.value === kind).label;
    return {
      prompt: de(ctx) ? 'Gleicher Ton, Schritt oder Sprung?' : 'Same note, step or leap?',
      audio: two(a, b), answer: kind, answerLabel: label, choices, key: `${a}-${b}`,
      review: `${Music.noteName(a, ctx.lang)} → ${Music.noteName(b, ctx.lang)}: ${label}`,
    };
  }

  // Intervall aufwärts; hören: nur die gut unterscheidbaren
  function interval(ctx, sizes, withPicture) {
    const d = pick(sizes);
    const a = rand(withPicture ? -1 : 0, 13 - d);
    const b = a + d;
    const list = names(ctx);
    const choices = sizes.map(s => ({ label: list[s], value: s }));
    return {
      prompt: withPicture
        ? (de(ctx) ? 'Welches Intervall ist das?' : 'Which interval is this?')
        : (de(ctx) ? 'Welches Intervall hörst du?' : 'Which interval do you hear?'),
      visual: withPicture ? () => Music.staff([a, b], { gap: 60 }) : null,
      audio: withPicture ? null : two(a, b),
      after: withPicture ? two(a, b) : null,
      answer: d, answerLabel: list[d], choices, key: `${a}-${d}`,
      review: `${Music.noteName(a, ctx.lang)} – ${Music.noteName(b, ctx.lang)}: ${list[d]}`,
    };
  }

  Quiz.register('musik', 'intervalle', {
    round: 10,
    speedBonus: { ms: 6000, points: 5 },
    modes: [
      { id: 'hochtief', icon: '↕️', points: 10, next: hochTief,
        title: { de: 'Höher oder tiefer?', en: 'Higher or lower?' },
        desc: { de: 'Zwei Töne vergleichen', en: 'Compare two notes' } },
      { id: 'schritt', icon: '🦶', points: 10, next: schrittSprung,
        title: { de: 'Schritt oder Sprung?', en: 'Step or leap?' },
        desc: { de: 'Gleich, Nachbarton oder weiter weg', en: 'Same, next note or further' } },
      { id: 'lesen', icon: '👀', points: 15, next: ctx => interval(ctx, [0, 1, 2, 3, 4, 5, 6, 7], true),
        title: { de: 'Intervalle lesen', en: 'Reading intervals' },
        desc: { de: 'Prime bis Oktave im Notenbild', en: 'Unison to octave on the staff' } },
      { id: 'hoeren', icon: '👂', points: 20, next: ctx => interval(ctx, [0, 1, 2, 4, 7], false),
        title: { de: 'Intervalle hören', en: 'Hearing intervals' },
        desc: { de: 'Prime, Sekunde, Terz, Quinte, Oktave', en: 'Unison, second, third, fifth, octave' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
    unmount: () => Music.stop(),
  });
})();
