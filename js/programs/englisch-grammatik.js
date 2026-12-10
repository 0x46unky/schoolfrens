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

  // present progressive oder simple present – Signalwörter entscheiden
  const ING = [
    ['play', 'plays', 'playing', 'football'], ['read', 'reads', 'reading', 'a comic'], ['swim', 'swims', 'swimming', 'in the lake'],
    ['ride', 'rides', 'riding', 'a bike'], ['watch', 'watches', 'watching', 'TV'], ['eat', 'eats', 'eating', 'an apple'],
    ['write', 'writes', 'writing', 'an email'], ['dance', 'dances', 'dancing', 'in the kitchen'], ['run', 'runs', 'running', 'in the park'],
    ['help', 'helps', 'helping', 'Mum'], ['sing', 'sings', 'singing', 'a song'],
  ];
  function progressive() {
    const [s, p] = subject(x => x[0] !== 'It');
    const [base, third, ing, obj] = pick(ING);
    const be = p === 'i' ? 'am' : p === '3' ? 'is' : 'are';
    const now = Math.random() < 0.55;
    const simple = p === '3' ? third : base;
    const answer = now ? `${be} ${ing}` : simple;
    const sentence = now
      ? pick([`Look! ${s} ${BLANK} ${obj}.`, `${s} ${BLANK} ${obj} at the moment.`, `${s} ${BLANK} ${obj} now.`])
      : pick([`${s} ${BLANK} ${obj} every day.`, `${s} often ${BLANK} ${obj}.`, `${s} ${BLANK} ${obj} on Mondays.`]);
    const wrongBe = p === '3' ? 'are' : 'is';
    const choices = shuffle([...new Set([answer, now ? simple : `${be} ${ing}`, `${wrongBe} ${ing}`, p === '3' ? base : third])]);
    return { text: sentence, slot: BLANK, answer, choices, key: sentence };
  }

  // my/your/his/her/its/our/their und s-genitive (Tom's)
  const POSS = { I: 'my', You: 'your', He: 'his', She: 'her', We: 'our', They: 'their' };
  const THINGS = ['bike', 'bag', 'dog', 'cat', 'pencil case', 'school bag', 'football'];
  function possessive() {
    if (Math.random() < 0.5) {
      const [pro, det] = pick(Object.entries(POSS));
      const thing = pick(THINGS);
      const has = pro === 'He' || pro === 'She' ? 'has' : 'have';
      const others = UI.sample(Object.values(POSS).filter(d => d !== det), 3);
      // eindeutig: „She has a dog. It's ___ dog.“
      return { text: `${pro} ${has} a ${thing}. It's ${BLANK} ${thing}.`, slot: BLANK, answer: det, choices: shuffle([det, ...others]), key: pro + thing };
    }
    const [owner, plural] = pick([['Tom', false], ['Emma', false], ['my sister', false], ['the teacher', false], ['my parents', true], ['the girls', true]]);
    const thing = pick(THINGS);
    const right = plural ? `${owner}'` : `${owner}'s`;
    const wrong = plural ? [`${owner}'s`, `${owner}s`] : [`${owner}s`, `${owner}s'`];
    const de = { Tom: 'Toms', Emma: 'Emmas', 'my sister': 'meiner Schwester', 'the teacher': 'des Lehrers', 'my parents': 'meiner Eltern', 'the girls': 'der Mädchen' }[owner];
    return { text: `This is ${BLANK} ${thing}. (${de})`, slot: BLANK, answer: right, choices: shuffle([right, ...wrong]), key: owner + thing };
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
        desc: { de: 'have got oder has got? (je nach Schulbuch)', en: 'have got or has got? (depends on your textbook)' } },
      { id: 'present', icon: '⏰', points: 15, next: present,
        title: { de: 'Simple present', en: 'Simple present' },
        desc: { de: 'He, she, it – das s muss mit!', en: 'He, she, it – don’t forget the s!' } },
      { id: 'dodoes', icon: '❓', points: 15, next: doDoes,
        title: { de: "do/does, don't/doesn't", en: "do/does, don't/doesn't" },
        desc: { de: 'Fragen und Verneinungen', en: 'Questions and negatives' } },
      { id: 'progressive', icon: '👀', points: 15, next: progressive,
        title: { de: 'Present progressive', en: 'Present progressive' },
        desc: { de: 'Look! He is playing … oder every day?', en: 'Look! He is playing … or every day?' } },
      { id: 'possessive', icon: '🏷️', points: 15, next: possessive,
        title: { de: 'my, your … und Tom’s', en: 'my, your … and Tom’s' },
        desc: { de: 'Besitz ausdrücken', en: 'Showing who owns something' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
  });
})();
