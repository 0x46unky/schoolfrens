// Mathe › Teiler & Primzahlen (Kernlehrplan NRW UV 6.1, Klasse 6): Teilbarkeitsregeln für 2, 3, 4, 5, 10
// (und kombiniert 6), Teiler, Primzahlen, Primfaktorzerlegung mit Potenzschreibweise.
(() => {
  const { rand, pick, shuffle, num } = UI;
  const L = (ctx, de, en) => (ctx.lang === 'de' ? de : en);
  const yesNo = ctx => [{ label: L(ctx, '✔️ ja', '✔️ yes'), value: 'ja' }, { label: L(ctx, '✖️ nein', '✖️ no'), value: 'nein' }];

  const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const divisors = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);
  const digitSum = n => String(n).split('').reduce((a, b) => a + Number(b), 0);

  const RULE = {
    2: { de: 'letzte Ziffer gerade', en: 'last digit even' },
    3: { de: 'Quersumme durch 3 teilbar', en: 'digit sum divisible by 3' },
    4: { de: 'letzte zwei Ziffern durch 4 teilbar', en: 'last two digits divisible by 4' },
    5: { de: 'letzte Ziffer 0 oder 5', en: 'last digit 0 or 5' },
    10: { de: 'letzte Ziffer 0', en: 'last digit 0' },
    6: { de: 'durch 2 und durch 3 teilbar', en: 'divisible by 2 and by 3' },
  };

  function regeln(ctx) {
    const d = pick([2, 3, 3, 4, 5, 10, 6]);
    const want = Math.random() < 0.5;
    let n;
    do { n = rand(100, 99999); } while ((n % d === 0) !== want);
    const extra = d === 3 || d === 6 ? `; ${L(ctx, 'Quersumme', 'digit sum')} = ${digitSum(n)}` : '';
    const rule = RULE[d][ctx.lang === 'de' ? 'de' : 'en'];
    return {
      prompt: L(ctx, `Ist ${num(n)} durch ${d} teilbar?`, `Is ${num(n)} divisible by ${d}?`),
      answer: want ? 'ja' : 'nein', answerLabel: `${want ? L(ctx, 'ja', 'yes') : L(ctx, 'nein', 'no')} – ${L(ctx, 'Regel', 'rule')}: ${rule}${extra}`,
      choices: yesNo(ctx), key: `${n}:${d}`,
      review: `${num(n)} : ${d} → ${want ? L(ctx, 'ja', 'yes') : L(ctx, 'nein', 'no')} (${L(ctx, 'Regel', 'rule')}: ${rule}${extra})`,
    };
  }

  function teiler(ctx) {
    const n = pick([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 56, 60, 63, 64, 72, 75, 80, 84, 90, 96, 100]);
    const divs = divisors(n);
    if (Math.random() < 0.5) {
      const right = pick(divs.filter(d => d > 1 && d < n));
      const wrong = shuffle(Array.from({ length: Math.min(n - 1, 30) }, (_, i) => i + 2).filter(d => n % d !== 0)).slice(0, 3);
      return {
        prompt: L(ctx, `Welche Zahl ist ein Teiler von ${n}?`, `Which number is a divisor of ${n}?`),
        answer: right, choices: shuffle([right, ...wrong]), key: `t${n}`,
        review: `T${n} = { ${divs.join(', ')} }`,
      };
    }
    return {
      prompt: L(ctx, `Wie viele Teiler hat ${n}?`, `How many divisors does ${n} have?`),
      answer: divs.length, key: `a${n}`, review: `T${n} = { ${divs.join(', ')} } → ${divs.length}`,
    };
  }

  function primzahl(ctx) {
    // knifflige Kandidaten: ungerade, nicht auf 5 endend
    const prime = Math.random() < 0.5;
    let n;
    do { n = rand(2, 120); } while (isPrime(n) !== prime || (!prime && (n % 2 === 0 || n % 5 === 0) && Math.random() < 0.8));
    const why = prime ? L(ctx, 'nur durch 1 und sich selbst teilbar', 'only divisible by 1 and itself')
      : `= ${divisors(n)[1]} · ${n / divisors(n)[1]}`;
    return {
      prompt: L(ctx, `Ist ${n} eine Primzahl?`, `Is ${n} a prime number?`),
      answer: prime ? 'ja' : 'nein', answerLabel: `${prime ? L(ctx, 'ja', 'yes') : L(ctx, 'nein', 'no')} – ${n} ${why}`,
      choices: yesNo(ctx), key: `p${n}`, review: `${n}: ${prime ? L(ctx, 'Primzahl', 'prime') : why}`,
    };
  }

  // Primfaktorzerlegung: fehlenden Faktor finden oder Potenzschreibweise ausrechnen
  const SUP = { 2: '²', 3: '³', 4: '⁴', 5: '⁵' };
  function zerlegung() {
    const factors = [];
    const count = rand(3, 5);
    for (let i = 0; i < count; i++) factors.push(pick([2, 2, 2, 3, 3, 5, 7]));
    factors.sort((a, b) => a - b);
    const n = factors.reduce((a, b) => a * b, 1);
    if (n > 500) return zerlegung();
    if (Math.random() < 0.5) {
      const idx = rand(0, factors.length - 1);
      const shown = factors.map((f, i) => (i === idx ? '?' : f)).join(' · ');
      return { text: `${n} = ${shown}`, answer: factors[idx], key: `z${n}${idx}` };
    }
    const groups = [...new Set(factors)].map(p => {
      const k = factors.filter(f => f === p).length;
      return k > 1 ? `${p}${SUP[k]}` : String(p);
    });
    return { text: groups.join(' · '), answer: n, key: `p${n}` };
  }

  Quiz.register('mathe', 'teiler', {
    round: 10,
    speedBonus: { ms: 10000, points: 5 },
    modes: [
      { id: 'regeln', icon: '✅', points: 10, next: regeln,
        title: { de: 'Teilbarkeitsregeln', en: 'Divisibility rules' },
        desc: { de: 'durch 2, 3, 4, 5, 6, 10 teilbar?', en: 'divisible by 2, 3, 4, 5, 6, 10?' } },
      { id: 'teiler', icon: '🔍', points: 15, next: teiler,
        title: { de: 'Teiler finden', en: 'Find divisors' },
        desc: { de: 'Teiler und Teilermengen', en: 'Divisors and divisor sets' } },
      { id: 'primzahl', icon: '💎', points: 15, next: primzahl,
        title: { de: 'Primzahlen', en: 'Prime numbers' },
        desc: { de: 'Primzahl oder nicht?', en: 'Prime or not?' } },
      { id: 'zerlegung', icon: '🧬', points: 20, next: zerlegung,
        title: { de: 'Primfaktorzerlegung', en: 'Prime factorisation' },
        desc: { de: '60 = 2 · 2 · 3 · ?, 2³ · 3 = ?', en: '60 = 2 · 2 · 3 · ?, 2³ · 3 = ?' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
