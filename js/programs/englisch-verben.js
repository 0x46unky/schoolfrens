// Englisch › Unregelmäßige Verben (Klasse 5): simple past schreiben und erkennen, Grundform finden, past participle.
(() => {
  const { pick, sample, shuffle } = UI;

  // Grundform, simple past (Alternativen mit |), past participle, deutsch
  const VERBS = [
    ['be', 'was|were', 'been', 'sein'], ['have', 'had', 'had', 'haben'], ['do', 'did', 'done', 'tun, machen'],
    ['go', 'went', 'gone', 'gehen'], ['come', 'came', 'come', 'kommen'], ['see', 'saw', 'seen', 'sehen'],
    ['get', 'got', 'got', 'bekommen'], ['give', 'gave', 'given', 'geben'], ['take', 'took', 'taken', 'nehmen'],
    ['make', 'made', 'made', 'machen'], ['say', 'said', 'said', 'sagen'], ['eat', 'ate', 'eaten', 'essen'],
    ['drink', 'drank', 'drunk', 'trinken'], ['buy', 'bought', 'bought', 'kaufen'], ['bring', 'brought', 'brought', 'bringen'],
    ['think', 'thought', 'thought', 'denken'], ['know', 'knew', 'known', 'wissen, kennen'], ['find', 'found', 'found', 'finden'],
    ['sing', 'sang', 'sung', 'singen'], ['swim', 'swam', 'swum', 'schwimmen'], ['run', 'ran', 'run', 'rennen'],
    ['write', 'wrote', 'written', 'schreiben'], ['read', 'read', 'read', 'lesen'], ['ride', 'rode', 'ridden', 'reiten, fahren'],
    ['sleep', 'slept', 'slept', 'schlafen'], ['sit', 'sat', 'sat', 'sitzen'], ['stand', 'stood', 'stood', 'stehen'],
    ['meet', 'met', 'met', 'treffen'], ['tell', 'told', 'told', 'erzählen'], ['feel', 'felt', 'felt', 'fühlen'],
    ['leave', 'left', 'left', 'verlassen'], ['lose', 'lost', 'lost', 'verlieren'], ['win', 'won', 'won', 'gewinnen'],
    ['begin', 'began', 'begun', 'beginnen'], ['fly', 'flew', 'flown', 'fliegen'], ['forget', 'forgot', 'forgotten', 'vergessen'],
    ['wear', 'wore', 'worn', 'tragen (Kleidung)'], ['put', 'put', 'put', 'legen, stellen'], ['cut', 'cut', 'cut', 'schneiden'],
    ['hear', 'heard', 'heard', 'hören'], ['send', 'sent', 'sent', 'schicken'], ['teach', 'taught', 'taught', 'unterrichten'],
    ['catch', 'caught', 'caught', 'fangen'], ['understand', 'understood', 'understood', 'verstehen'], ['become', 'became', 'become', 'werden'],
    ['fall', 'fell', 'fallen', 'fallen'], ['find', 'found', 'found', 'finden'], ['speak', 'spoke', 'spoken', 'sprechen'],
    ['drive', 'drove', 'driven', 'fahren (Auto)'], ['throw', 'threw', 'thrown', 'werfen'], ['draw', 'drew', 'drawn', 'zeichnen'],
    ['learn', 'learnt|learned', 'learnt|learned', 'lernen'], ['sell', 'sold', 'sold', 'verkaufen'], ['pay', 'paid', 'paid', 'bezahlen'],
  ].filter((v, i, a) => a.findIndex(w => w[0] === v[0]) === i)
    .map(([inf, past, pp, de]) => ({ inf, past: past.split('|'), pp: pp.split('|'), de }));

  const show = forms => forms.join(' / ');

  // Falsche Formen, die Kinder oft schreiben: goed, eated …
  const regular = inf => (inf.endsWith('e') ? inf + 'd' : inf + 'ed');

  function pastChoices(v) {
    const wrong = new Set([regular(v.inf)]);
    for (const w of sample(VERBS, 6, [v])) { if (wrong.size >= 3) break; if (!v.past.includes(w.past[0])) wrong.add(w.past[0]); }
    return shuffle([v.past[0], ...[...wrong].filter(x => !v.past.includes(x)).slice(0, 3)]);
  }

  Quiz.register('englisch', 'verben', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'past-choice', icon: '👆', points: 10,
        title: { de: 'Simple past wählen', en: 'Choose the simple past' },
        desc: { de: 'go → went, goed oder gone?', en: 'go → went, goed or gone?' },
        next() {
          const v = pick(VERBS);
          return { text: `${v.inf} → ?`, answer: v.past[0], answerLabel: show(v.past), choices: pastChoices(v), key: v.inf, review: `${v.inf} → ${show(v.past)} (${v.de})` };
        } },
      { id: 'past-write', icon: '✍️', points: 20, speedMs: 12000,
        title: { de: 'Simple past schreiben', en: 'Write the simple past' },
        desc: { de: 'Tippe die Vergangenheitsform', en: 'Type the past tense' },
        next() {
          const v = pick(VERBS);
          return { text: `${v.inf} (${v.de}) → ?`, answer: v.past[0], accept: v.past, answerLabel: show(v.past), input: 'text', key: v.inf,
            after: () => Speech.say(`${v.inf}, ${v.past[0]}`) };
        } },
      { id: 'infinitive', icon: '🔙', points: 10,
        title: { de: 'Grundform finden', en: 'Find the base form' },
        desc: { de: 'went → go', en: 'went → go' },
        next() {
          const v = pick(VERBS.filter(x => x.past[0] !== x.inf));
          const others = sample(VERBS.filter(x => x.inf !== v.inf), 3).map(x => x.inf);
          return { text: `${v.past[0]} → ?`, answer: v.inf, choices: shuffle([v.inf, ...others]), key: v.inf, review: `${v.past[0]} → ${v.inf} (${v.de})` };
        } },
      { id: 'pp-write', icon: '🏆', points: 25, speedMs: 15000,
        title: { de: 'Past participle (Profis)', en: 'Past participle (pro)' },
        desc: { de: 'go – went – ?', en: 'go – went – ?' },
        next() {
          const v = pick(VERBS);
          return { text: `${v.inf} – ${v.past[0]} – ?`, answer: v.pp[0], accept: v.pp, answerLabel: show(v.pp), input: 'text', key: v.inf,
            after: () => Speech.say(`${v.inf}, ${v.past[0]}, ${v.pp[0]}`) };
        } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
    unmount: () => Speech.stop(),
  });
})();
