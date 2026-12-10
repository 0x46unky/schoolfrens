// Englisch › Grammatik (Klasse 5): to be, have got/has got, simple present (-s), do/does und don't/doesn't.
(() => {
  const { pick, shuffle } = UI;
  const BLANK = '___';

  // Subjekte: Text und ob 3. Person Einzahl (he/she/it)
  const SUBJECTS = [
    ['I', 'i'], ['You', 'you'], ['We', 'pl'], ['They', 'pl'],
    ['He', '3'], ['She', '3'], ['It', '3'], ['Tom', '3'], ['Emma', '3'], ['My sister', '3'], ['Our teacher', '3'],
    ['Tom and Emma', 'pl'], ['My parents', 'pl'], ['The children', 'pl'],
  ];
  const subject = (filter = () => true) => pick(SUBJECTS.filter(filter));

  // to be: am / is / are
  function toBe() {
    const [s, p] = subject(x => x[0] !== 'It');
    const rest = pick(['eleven years old.', 'at school.', 'in the garden.', 'hungry.', 'from Germany.', 'happy today.', 'in the kitchen.', 'late again.', 'good at football.']);
    const answer = p === 'i' ? 'am' : p === '3' ? 'is' : 'are';
    return { text: `${s} ${BLANK} ${rest}`, slot: BLANK, answer, choices: ['am', 'is', 'are'], key: s + rest };
  }

  // have got / has got
  function haveGot() {
    const [s, p] = subject(x => x[0] !== 'It');
    const rest = pick(['a dog.', 'two sisters.', 'a new bike.', 'blue eyes.', 'a big bag.', 'a cat called Max.', 'lots of friends.', 'a red pencil case.']);
    const answer = p === '3' ? 'has got' : 'have got';
    return { text: `${s} ${BLANK} ${rest}`, slot: BLANK, answer, choices: ['have got', 'has got'], key: s + rest };
  }

  // simple present: play / plays
  const VERBS = [
    ['play', 'plays', 'football after school.'], ['like', 'likes', 'pizza.'], ['go', 'goes', 'to school by bus.'],
    ['watch', 'watches', 'TV in the evening.'], ['read', 'reads', 'comics.'], ['live', 'lives', 'in Berlin.'],
    ['have', 'has', 'breakfast at seven.'], ['do', 'does', 'homework every day.'], ['swim', 'swims', 'on Saturdays.'],
    ['study', 'studies', 'English.'], ['fly', 'flies', 'to London.'], ['wash', 'washes', 'the dishes.'],
    ['eat', 'eats', 'an apple every day.'], ['ride', 'rides', 'a bike to school.'], ['help', 'helps', 'in the kitchen.'],
  ];
  function present() {
    const [s, p] = subject(x => x[0] !== 'It');
    const [base, third, rest] = pick(VERBS);
    const answer = p === '3' ? third : base;
    return { text: `${s} ${BLANK} ${rest}`, slot: BLANK, answer, choices: shuffle([base, third]), key: s + base };
  }

  // do/does in Fragen, don't/doesn't in Verneinungen
  const ACTIVITIES = ['like fish', 'play tennis', 'go to school on Sundays', 'speak French', 'have a pet', 'watch TV in the morning', 'live in London'];
  function doDoes() {
    const [s, p] = subject(x => x[0] !== 'It' && x[0] !== 'I');
    const act = pick(ACTIVITIES);
    const third = p === '3';
    if (Math.random() < 0.5) {
      const subj = /^(Tom|Emma)/.test(s) ? s : s[0].toLowerCase() + s.slice(1); // „Does my sister …?“
      return { text: `${BLANK} ${subj} ${act}?`, slot: BLANK, answer: third ? 'Does' : 'Do', choices: ['Do', 'Does'], key: `q${s}${act}` };
    }
    return { text: `${s} ${BLANK} ${act}.`, slot: BLANK, answer: third ? "doesn't" : "don't", choices: ["don't", "doesn't"], key: `n${s}${act}` };
  }

  Quiz.register('englisch', 'grammatik', {
    round: 10,
    speedBonus: { ms: 6000, points: 5 },
    modes: [
      { id: 'tobe', icon: '🙋', points: 10, next: toBe,
        title: { de: 'to be', en: 'to be' },
        desc: { de: 'am, is oder are?', en: 'am, is or are?' } },
      { id: 'havegot', icon: '🎒', points: 10, next: haveGot,
        title: { de: 'have got', en: 'have got' },
        desc: { de: 'have got oder has got?', en: 'have got or has got?' } },
      { id: 'present', icon: '⏰', points: 15, next: present,
        title: { de: 'Simple present', en: 'Simple present' },
        desc: { de: 'He, she, it – das s muss mit!', en: 'He, she, it – don’t forget the s!' } },
      { id: 'dodoes', icon: '❓', points: 15, next: doDoes,
        title: { de: "do/does, don't/doesn't", en: "do/does, don't/doesn't" },
        desc: { de: 'Fragen und Verneinungen', en: 'Questions and negatives' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
