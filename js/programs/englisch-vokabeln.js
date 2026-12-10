// Englisch › Vokabeln (Klasse 5): Auswahl in beide Richtungen, Schreiben, Hören. Wörter in js/data/englisch-vokabeln.js.
(() => {
  const { pick, sample, shuffle } = UI;

  // 'mother|mum = die Mutter|Mutter' → { en: ['mother', 'mum'], de: ['die Mutter', 'Mutter'] }
  const parse = line => {
    const [en, de] = line.split(' = ');
    return { en: en.split('|'), de: de.split('|') };
  };
  const TOPICS = Object.entries(VOCAB).map(([id, t]) => ({ id, title: t.title, words: t.words.map(parse) }));
  const ALL = TOPICS.flatMap(t => t.words.map(w => ({ ...w, topic: t.id })));

  const wordsOf = group => (group === 'all' ? ALL : ALL.filter(w => w.topic === group));

  // Wort und drei falsche Antworten, möglichst aus demselben Thema
  function pickWord(group, side) {
    const pool = wordsOf(group);
    const word = pick(pool);
    const same = ALL.filter(w => w.topic === word.topic && w[side][0] !== word[side][0]);
    const others = sample(same.length >= 3 ? same : ALL.filter(w => w[side][0] !== word[side][0]), 3);
    const choices = shuffle([word, ...others]).map(w => w[side][0]);
    return { word, choices };
  }

  // Schreibweisen, die beim Tippen als richtig gelten: Alternativen, „to“ weglassen
  function acceptEn(word) {
    const out = new Set();
    for (const e of word.en) { out.add(e); if (e.startsWith('to ')) out.add(e.slice(3)); }
    return [...out];
  }

  Quiz.register('englisch', 'vokabeln', {
    round: 10,
    speedBonus: { ms: 6000, points: 5 },
    groupLabel: { de: 'Thema', en: 'Topic' },
    groups: [{ id: 'all', title: { de: 'Alle Themen', en: 'All topics' } }, ...TOPICS.map(t => ({ id: t.id, title: t.title }))],
    modes: [
      { id: 'de-en', icon: '🇩🇪', points: 10,
        title: { de: 'Deutsch → Englisch', en: 'German → English' },
        desc: { de: 'Wähle das englische Wort', en: 'Choose the English word' },
        next(ctx, group) {
          const { word, choices } = pickWord(group, 'en');
          return { text: word.de[0], answer: word.en[0], choices, key: word.en[0], after: () => Speech.say(word.en[0]) };
        } },
      { id: 'en-de', icon: '💬', points: 10,
        title: { de: 'Englisch → Deutsch', en: 'English → German' },
        desc: { de: 'Wähle das deutsche Wort', en: 'Choose the German word' },
        next(ctx, group) {
          const { word, choices } = pickWord(group, 'de');
          return { text: word.en[0], answer: word.de[0], choices, key: word.en[0] };
        } },
      { id: 'hoeren', icon: '👂', points: 15, available: () => Speech.available(),
        title: { de: 'Hören', en: 'Listening' },
        desc: { de: 'Was bedeutet das Wort, das du hörst?', en: 'What does the word you hear mean?' },
        next(ctx, group) {
          const { word, choices } = pickWord(group, 'de');
          return {
            prompt: ctx.lang === 'de' ? 'Was bedeutet das Wort?' : 'What does the word mean?',
            answer: word.de[0], answerLabel: `${word.en[0]} = ${word.de[0]}`, choices, key: word.en[0],
            audio: () => Speech.say(word.en[0]), review: `${word.en[0]} = ${word.de[0]}`,
          };
        } },
      { id: 'schreiben', icon: '✍️', points: 20, speedMs: 12000,
        title: { de: 'Schreiben', en: 'Spelling' },
        desc: { de: 'Schreibe das englische Wort', en: 'Type the English word' },
        next(ctx, group) {
          const word = pick(wordsOf(group));
          return { text: word.de[0], answer: word.en[0], accept: acceptEn(word), input: 'text', key: word.en[0], after: () => Speech.say(word.en[0]) };
        } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
    unmount: () => Speech.stop(),
  });
})();
