// Mathe › Große Zahlen (Klasse 5): Stellenwerte, Runden, Nachbarzahlen, Zahlen aus Stellenwerten zusammensetzen.
(() => {
  const { rand, pick, num } = UI;

  // Stellen: 0 = Einer … 6 = Millionen
  const PLACES = {
    de: ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender', 'Millionen'],
    en: ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions'],
  };
  const SHORT = { de: ['E', 'Z', 'H', 'T', 'ZT', 'HT', 'M'], en: ['O', 'T', 'H', 'Th', 'TTh', 'HTh', 'M'] };
  const lang = ctx => (ctx.lang === 'de' ? 'de' : 'en');

  // Zufallszahl mit 5–7 Stellen, ohne zu viele Nullen
  const bigNumber = () => rand(10000, 9999999);

  function stellen(ctx) {
    const n = rand(100000, 9999999);
    const digits = String(n).length;
    const place = rand(0, digits - 1);
    const digit = Math.floor(n / 10 ** place) % 10;
    const name = PLACES[lang(ctx)][place];
    const prompt = ctx.lang === 'de'
      ? `Welche Ziffer steht in ${num(n)} an der ${name}stelle?`
      : `Which digit of ${num(n)} is in the ${name} place?`;
    return { prompt, answer: digit, key: `${n}-${place}`, review: `${num(n)}: ${name} → ${digit}` };
  }

  function runden(ctx) {
    const n = bigNumber();
    const max = String(n).length - 1;
    const place = rand(1, Math.min(max, 5));        // auf Zehner … Hunderttausender
    const unit = 10 ** place;
    const answer = Math.round(n / unit) * unit;
    const name = PLACES[lang(ctx)][place];
    const prompt = ctx.lang === 'de'
      ? `Runde ${num(n)} auf ${name}.`
      : `Round ${num(n)} to the nearest ${name.replace(/s$/, '')}.`;
    return { prompt, answer, key: `${n}-${place}`, review: `${num(n)} ≈ ${num(answer)} (${name})` };
  }

  function nachbar(ctx) {
    // Zahlen nahe an einem „Übergang“ wie 399 999 oder 1 000 000
    const base = pick([rand(1, 99) * 10000, rand(1, 9) * 100000, rand(1, 9) * 1000000, rand(10, 999) * 1000]);
    const n = base + pick([-1, 0, 1]);
    const next = Math.random() < 0.5;
    const answer = next ? n + 1 : n - 1;
    const de = next ? 'Nachfolger' : 'Vorgänger';
    const en = next ? 'successor (the next number)' : 'predecessor (the number before)';
    const prompt = ctx.lang === 'de' ? `Wie heißt der ${de} von ${num(n)}?` : `What is the ${en} of ${num(n)}?`;
    return { prompt, answer, key: `${n}${next}`, review: `${ctx.lang === 'de' ? de : en.split(' ')[0]} ${num(n)} → ${num(answer)}` };
  }

  function zerlegen(ctx) {
    // 3 bis 4 Stellen mit Ziffern ≠ 0, Rest 0: 4 HT + 2 ZT + 7 E
    const places = UI.sample([0, 1, 2, 3, 4, 5, 6], rand(3, 4)).sort((a, b) => b - a);
    let answer = 0;
    const parts = places.map(p => {
      const d = rand(1, 9);
      answer += d * 10 ** p;
      return `${d} ${SHORT[lang(ctx)][p]}`;
    });
    return { text: parts.join(' + '), answer, key: String(answer) };
  }

  Quiz.register('mathe', 'zahlen', {
    round: 10,
    speedBonus: { ms: 10000, points: 5 },
    modes: [
      { id: 'stellen', icon: '🔍', points: 10, next: stellen,
        title: { de: 'Stellenwerte', en: 'Place value' },
        desc: { de: 'Welche Ziffer steht an der Tausenderstelle?', en: 'Which digit is in the thousands place?' } },
      { id: 'zerlegen', icon: '🧱', points: 15, next: zerlegen,
        title: { de: 'Zusammensetzen', en: 'Build the number' },
        desc: { de: '4 HT + 2 ZT + 7 E = ? (M, HT, ZT, T, H, Z, E)', en: '4 HTh + 2 TTh + 7 O = ? (M, HTh, TTh, Th, H, T, O)' } },
      { id: 'runden', icon: '🎯', points: 15, next: runden,
        title: { de: 'Runden', en: 'Rounding' },
        desc: { de: 'Runde 4 728 315 auf Tausender', en: 'Round 4 728 315 to the nearest thousand' } },
      { id: 'nachbar', icon: '↔️', points: 10, next: nachbar,
        title: { de: 'Vorgänger & Nachfolger', en: 'Before & after' },
        desc: { de: 'Was kommt nach 399 999?', en: 'What comes after 399 999?' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
