// Mathe › Einmaleins (Klasse 5): kleines und großes Einmaleins, Umkehraufgaben, Quadratzahlen.
(() => {
  const { el, rand, pick } = UI;
  const ROUND = 10;
  const SPEED = { ms: 5000, points: 5 };

  const MODES = [
    { id: 'klein', icon: '✖️', points: 10,
      title: { de: 'Kleines Einmaleins', en: 'Times tables 1–10' },
      desc: { de: '3 · 7, 8 · 9 …', en: '3 × 7, 8 × 9 …' },
      next() { const a = rand(2, 10), b = rand(2, 10); return { text: `${a} · ${b}`, answer: a * b, key: [a, b].sort().join('x') }; } },
    { id: 'teilen', icon: '➗', points: 12,
      title: { de: 'Geteilt', en: 'Division' },
      desc: { de: '56 : 7, 72 : 8 …', en: '56 ÷ 7, 72 ÷ 8 …' },
      next() { const a = rand(2, 10), b = rand(2, 10); return { text: `${a * b} : ${a}`, answer: b, key: `${a * b}:${a}` }; } },
    { id: 'gross', icon: '💪', points: 20,
      title: { de: 'Großes Einmaleins', en: 'Times tables 11–20' },
      desc: { de: '13 · 6, 17 · 4 …', en: '13 × 6, 17 × 4 …' },
      next() { const a = rand(11, 20), b = rand(2, 9); return { text: `${a} · ${b}`, answer: a * b, key: `${a}x${b}` }; } },
    { id: 'quadrat', icon: '🟦', points: 15,
      title: { de: 'Quadratzahlen', en: 'Square numbers' },
      desc: { de: '1² bis 20²', en: '1² to 20²' },
      next() { const a = rand(1, 20); return { text: `${a}²`, answer: a * a, key: `q${a}` }; } },
    { id: 'mix', icon: '🎲', points: null,
      title: { de: 'Gemischt', en: 'Mixed' },
      desc: { de: 'Alles durcheinander', en: 'Everything mixed' },
      next() { const m = pick(MODES.filter(x => x.id !== 'mix')); return { ...m.next(), points: m.points }; } },
  ];

  let quiz = null;

  function showMenu(root, ctx) {
    stopQuiz();
    const best = ctx.store.get('best', {});
    root.replaceChildren(
      el('p', { class: 'muted center', text: ctx.t('chooseMode', { n: ROUND }) }),
      el('div', { class: 'tiles small' }, MODES.map(m => el('button', {
        type: 'button', class: 'tile c-mathe', onclick: () => startRound(root, ctx, m),
      },
        el('span', { class: 'tile-icon', 'aria-hidden': 'true', text: m.icon }),
        el('span', { class: 'tile-title', text: ctx.L(m.title) }),
        el('span', { class: 'tile-desc', text: ctx.L(m.desc) }),
        el('span', { class: 'tile-meta' },
          m.points ? ctx.t('perTask', { p: m.points }) : ctx.t('perTaskMixed'),
          best[m.id] ? ` · ${ctx.t('bestRound', { c: best[m.id], n: ROUND })}` : ''),
      ))),
    );
  }

  function startRound(root, ctx, mode) {
    stopQuiz();
    quiz = Quiz.run(root, ctx, {
      total: ROUND,
      speedBonus: SPEED,
      next: () => ({ points: mode.points, ...mode.next() }),
      onEnd: r => {
        const best = ctx.store.get('best', {});
        if (r.correct > (best[mode.id] || 0)) { best[mode.id] = r.correct; ctx.store.set('best', best); }
        return ctx.reportRound(r);
      },
      onAgain: () => startRound(root, ctx, mode),
      onMenu: () => showMenu(root, ctx),
    });
  }

  function stopQuiz() {
    if (quiz) { quiz.destroy(); quiz = null; }
  }

  SF.register('mathe', 'einmaleins', {
    mount(root, ctx) { showMenu(root, ctx); },
    unmount() { stopQuiz(); },
  });
})();
