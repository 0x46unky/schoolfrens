// Mathe › Einmaleins (Klasse 5): kleines und großes Einmaleins, Umkehraufgaben, Quadratzahlen.
(() => {
  const { rand } = UI;

  Quiz.register('mathe', 'einmaleins', {
    round: 10,
    speedBonus: { ms: 5000, points: 5 },
    modes: [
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
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
