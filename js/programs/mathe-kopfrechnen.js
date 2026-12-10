// Mathe › Kopfrechnen (Klasse 5): Plus/Minus bis 1000, Mal/Geteilt mit einstelligen Zahlen,
// Rechnen mit Zehnern/Hundertern, Rechenregeln (Punkt vor Strich, Klammern). Alle Ergebnisse ganz und ≥ 0.
(() => {
  const { rand, pick } = UI;
  const MINUS = '−';

  // Plus/Minus: zweistellig ± zweistellig oder dreistellig ± zweistellig, Ergebnis bis 1000
  function plusMinus() {
    const big = Math.random() < 0.5;
    const a = big ? rand(101, 899) : rand(21, 99);
    const b = rand(12, 99);
    if (Math.random() < 0.5) return { text: `${a} + ${b}`, answer: a + b, key: `${a}+${b}` };
    const [x, y] = a >= b ? [a, b] : [b, a];
    return { text: `${x} ${MINUS} ${y}`, answer: x - y, key: `${x}-${y}` };
  }

  // Mal/Geteilt: zweistellig · einstellig, und die Umkehrung
  function malGeteilt() {
    const a = rand(12, 39), b = rand(2, 9);
    if (Math.random() < 0.5) return { text: `${a} · ${b}`, answer: a * b, key: `${a}x${b}` };
    return { text: `${a * b} : ${b}`, answer: a, key: `${a * b}:${b}` };
  }

  // Zehner und Hunderter: 3500 + 2700, 4000 − 1250, 60 · 30, 2400 : 6
  function nullen() {
    switch (rand(0, 3)) {
      case 0: { const a = rand(11, 79) * 100, b = rand(11, 49) * 100; return { text: `${a} + ${b}`, answer: a + b, key: `${a}+${b}` }; }
      case 1: { const a = rand(20, 90) * 100, b = rand(5, a / 50 - 1) * 50; return { text: `${a} ${MINUS} ${b}`, answer: a - b, key: `${a}-${b}` }; }
      case 2: { const a = rand(2, 9) * 10, b = rand(2, 9) * pick([1, 10]); return { text: `${a} · ${b}`, answer: a * b, key: `${a}x${b}` }; }
      default: { const b = rand(2, 9), q = rand(2, 9) * pick([10, 100]); return { text: `${q * b} : ${b}`, answer: q, key: `${q * b}:${b}` }; }
    }
  }

  // Rechenregeln: Punkt vor Strich und Klammern
  function regeln() {
    const a = rand(2, 9), b = rand(2, 9), c = rand(2, 20);
    switch (rand(0, 4)) {
      case 0: return { text: `${c} + ${a} · ${b}`, answer: c + a * b, key: `r0-${c}-${a}-${b}` };
      case 1: { const x = a * b + rand(0, 30); return { text: `${x} ${MINUS} ${a} · ${b}`, answer: x - a * b, key: `r1-${x}-${a}-${b}` }; }
      case 2: return { text: `(${c} + ${a}) · ${b}`, answer: (c + a) * b, key: `r2-${c}-${a}-${b}` };
      case 3: { const x = c + a; return { text: `(${x} ${MINUS} ${a}) · ${b}`, answer: c * b, key: `r3-${x}-${a}-${b}` }; }
      default: { const x = a * b, y = a + rand(0, 20); // y ≥ a = Ergebnis der Division
        return { text: `${y} ${MINUS} ${x} : ${b}`, answer: y - a, key: `r4-${y}-${x}-${b}` }; }
    }
  }

  Quiz.register('mathe', 'kopfrechnen', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'plusminus', icon: '➕', points: 10, next: plusMinus,
        title: { de: 'Plus und Minus', en: 'Add and subtract' },
        desc: { de: '347 + 58, 92 − 47 …', en: '347 + 58, 92 − 47 …' } },
      { id: 'malgeteilt', icon: '✖️', points: 15, next: malGeteilt,
        title: { de: 'Mal und Geteilt', en: 'Multiply and divide' },
        desc: { de: '23 · 4, 96 : 8 …', en: '23 × 4, 96 ÷ 8 …' } },
      { id: 'nullen', icon: '💯', points: 15, next: nullen,
        title: { de: 'Zehner & Hunderter', en: 'Tens & hundreds' },
        desc: { de: '3500 + 2700, 60 · 30 …', en: '3500 + 2700, 60 × 30 …' } },
      { id: 'regeln', icon: '🧠', points: 20, next: regeln,
        title: { de: 'Rechenregeln', en: 'Order of operations' },
        desc: { de: 'Punkt vor Strich, Klammern zuerst', en: '× and ÷ before + and −, brackets first' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
