// Musik › Noten lesen (Klasse 5): Notennamen im Violinschlüssel, mit und ohne Hilfslinien.
(() => {
  const { rand, pick } = UI;

  function task(ctx, steps) {
    const step = pick(steps);
    const choices = Music.LETTERS[ctx.lang === 'de' ? 'de' : 'en'].map((l, i) => ({ label: l, value: i }));
    const name = Music.noteName(step, ctx.lang);
    return {
      prompt: ctx.lang === 'de' ? 'Wie heißt diese Note?' : 'What is this note called?',
      visual: () => Music.staff([step]),
      answer: ((step % 7) + 7) % 7, answerLabel: `${Music.letter(step, ctx.lang)} (${name})`,
      choices, key: `n${step}`,
      after: () => Music.play([[step, 0, 0.9]]),
      review: `${name} = ${Music.letter(step, ctx.lang)}`,
    };
  }

  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  Quiz.register('musik', 'noten', {
    round: 10,
    speedBonus: { ms: 5000, points: 5 },
    modes: [
      { id: 'linien', icon: '🎼', points: 10, next: ctx => task(ctx, range(2, 10)),
        title: { de: 'Im Notensystem', en: 'On the staff' },
        desc: { de: "e' bis f'' – auf den Linien und dazwischen", en: 'E4 to F5 – on lines and in spaces' } },
      { id: 'hilfslinien', icon: '🪜', points: 15, next: ctx => task(ctx, [-2, -1, 0, 1, 11, 12, 13, 14]),
        title: { de: 'Mit Hilfslinien', en: 'With ledger lines' },
        desc: { de: "a bis d' und g'' bis c'''", en: 'A3 to D4 and G5 to C6' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Alle Noten', en: 'All notes' },
        desc: { de: "a bis c'''", en: 'A3 to C6' } },
    ],
    unmount: () => Music.stop(),
  });
})();
