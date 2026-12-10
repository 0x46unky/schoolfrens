// Deutsch › Zeitformen (Kernlehrplan NRW G9 Deutsch, Inhaltsfeld 1: Konjugation – Tempus).
// Verbformen und Hilfsverben abgeglichen mit duden.de (Dezember 2026); nur Verben, deren Formen dort belegt
// sind und deren Perfekt-Hilfsverb in der gewählten Bedeutung eindeutig ist.
(() => {
  const { pick } = UI;

  // [Infinitiv, 3. Person Präsens, Präteritum, Partizip II, Hilfsverb, Ergänzung, stark?]
  const VERBS = [
    ['gehen', 'geht', 'ging', 'gegangen', 'sein', 'nach Hause', true],
    ['laufen', 'läuft', 'lief', 'gelaufen', 'sein', 'in den Park', true],
    ['fliegen', 'fliegt', 'flog', 'geflogen', 'sein', 'nach Spanien', true],
    ['kommen', 'kommt', 'kam', 'gekommen', 'sein', 'zu spät', true],
    ['bleiben', 'bleibt', 'blieb', 'geblieben', 'sein', 'zu Hause', true],
    ['springen', 'springt', 'sprang', 'gesprungen', 'sein', 'ins Wasser', true],
    ['singen', 'singt', 'sang', 'gesungen', 'haben', 'ein Lied', true],
    ['schreiben', 'schreibt', 'schrieb', 'geschrieben', 'haben', 'einen Brief', true],
    ['essen', 'isst', 'aß', 'gegessen', 'haben', 'einen Apfel', true],
    ['trinken', 'trinkt', 'trank', 'getrunken', 'haben', 'einen Saft', true],
    ['finden', 'findet', 'fand', 'gefunden', 'haben', 'den Schlüssel', true],
    ['nehmen', 'nimmt', 'nahm', 'genommen', 'haben', 'den Bus', true],
    ['helfen', 'hilft', 'half', 'geholfen', 'haben', 'der Oma', true],
    ['sprechen', 'spricht', 'sprach', 'gesprochen', 'haben', 'mit dem Lehrer', true],
    ['werfen', 'wirft', 'warf', 'geworfen', 'haben', 'den Ball', true],
    ['treffen', 'trifft', 'traf', 'getroffen', 'haben', 'eine Freundin', true],
    ['bringen', 'bringt', 'brachte', 'gebracht', 'haben', 'das Paket', true],
    ['denken', 'denkt', 'dachte', 'gedacht', 'haben', 'an die Ferien', true],
    ['wissen', 'weiß', 'wusste', 'gewusst', 'haben', 'die Antwort', true],
    ['spielen', 'spielt', 'spielte', 'gespielt', 'haben', 'Fußball', false],
    ['malen', 'malt', 'malte', 'gemalt', 'haben', 'ein Bild', false],
    ['kaufen', 'kauft', 'kaufte', 'gekauft', 'haben', 'Brot', false],
    ['lernen', 'lernt', 'lernte', 'gelernt', 'haben', 'Vokabeln', false],
    ['wohnen', 'wohnt', 'wohnte', 'gewohnt', 'haben', 'in Köln', false],
    ['tanzen', 'tanzt', 'tanzte', 'getanzt', 'haben', 'im Garten', false],
  ];
  const WHO = ['Lena', 'Tim', 'Mia', 'Ben', 'Oma', 'Jonas', 'Emma'];
  const TENSES = [
    { de: 'Präsens', en: 'present' }, { de: 'Präteritum', en: 'simple past (Präteritum)' },
    { de: 'Perfekt', en: 'perfect' }, { de: 'Plusquamperfekt', en: 'past perfect' }, { de: 'Futur I', en: 'future (Futur I)' },
  ];
  const AUX = { haben: ['hat', 'hatte'], sein: ['ist', 'war'] };

  function sentence(v, who, t) {
    const [inf, pres, prat, part, aux, rest] = v;
    switch (t) {
      case 0: return `${who} ${pres} ${rest}.`;
      case 1: return `${who} ${prat} ${rest}.`;
      case 2: return `${who} ${AUX[aux][0]} ${rest} ${part}.`;
      case 3: return `${who} ${AUX[aux][1]} ${rest} ${part}.`;
      default: return `${who} wird ${rest} ${inf}.`;
    }
  }

  function erkennen(ctx) {
    const v = pick(VERBS), who = pick(WHO), t = Math.floor(Math.random() * 5);
    const s = sentence(v, who, t);
    return Quiz.choice(ctx, {
      prompt: { de: 'In welcher Zeitform steht der Satz?', en: 'Which tense is the sentence in?' },
      show: s, small: true, answer: TENSES[t], options: TENSES, key: s,
    });
  }

  function umformen(ctx) {
    const v = pick(VERBS), who = pick(WHO), t = 1 + Math.floor(Math.random() * 4);
    const [inf, pres, prat, part, aux, rest, strong] = v;
    const right = sentence(v, who, t);
    const stem = inf.replace(/en$/, '');
    const wrongAux = aux === 'haben' ? 'sein' : 'haben';
    const wrong = {
      1: [`${who} ${stem}te ${rest}.`, sentence(v, who, 2), `${who} ${pres}e ${rest}.`],
      2: [`${who} ${AUX[wrongAux][0]} ${rest} ${part}.`, `${who} ${AUX[aux][0]} ${rest} ge${stem}t.`, sentence(v, who, 3)],
      3: [`${who} ${AUX[wrongAux][1]} ${rest} ${part}.`, sentence(v, who, 2), `${who} ${AUX[aux][1]} ${rest} ${inf}.`],
      4: [`${who} wird ${rest} ${part}.`, `${who} werden ${rest} ${inf}.`, sentence(v, who, 0)],
    }[t].filter(w => w !== right && (t !== 1 || strong || !w.includes(`${stem}te `)));
    return Quiz.choice(ctx, {
      prompt: { de: `Setze ins ${Quiz.L(ctx, TENSES[t])}:`, en: `Put into the ${Quiz.L(ctx, TENSES[t])}:` },
      show: sentence(v, who, 0), small: true, answer: right, wrong, key: `u${inf}${t}`,
      review: `${sentence(v, who, 0)} → ${right}`,
    });
  }

  // Präteritum und Hilfsverb der starken Verben
  function stark(ctx) {
    const strong = VERBS.filter(v => v[6]);
    const v = pick(strong);
    const [inf, pres, prat, part, aux] = v;
    if (Math.random() < 0.35) {
      return Quiz.choice(ctx, {
        prompt: { de: 'Perfekt mit „haben“ oder „sein“?', en: 'Perfect with “haben” or “sein”?' },
        show: `${inf} → er/sie … ${part}`, answer: aux === 'haben' ? 'hat' : 'ist', options: ['hat', 'ist'],
        note: aux === 'sein' ? { de: 'Verben der Bewegung bilden das Perfekt meist mit „sein“', en: 'verbs of movement usually take “sein”' } : null,
        key: `h${inf}`,
      });
    }
    const stem = inf.replace(/en$/, '');
    return Quiz.choice(ctx, {
      prompt: { de: 'Wie heißt das Präteritum (er/sie …)?', en: 'What is the simple past (er/sie …)?' },
      show: inf, answer: prat, wrong: [`${stem}te`, pres, part, `${stem}tete`], key: `p${inf}`,
      review: `${inf} – ${prat} – ${AUX[aux][0]} ${part}`,
    });
  }

  Quiz.register('deutsch', 'zeitformen', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'erkennen', icon: '🔍', points: 10, next: erkennen,
        title: { de: 'Zeitform erkennen', en: 'Recognise the tense' },
        desc: { de: 'Präsens, Präteritum, Perfekt, Plusquamperfekt, Futur I', en: 'Five tenses' } },
      { id: 'umformen', icon: '🔄', points: 15, speedMs: 10000, next: umformen,
        title: { de: 'Sätze umformen', en: 'Change the tense' },
        desc: { de: 'Setze den Satz in eine andere Zeitform', en: 'Put the sentence into another tense' } },
      { id: 'stark', icon: '💪', points: 15, next: stark,
        title: { de: 'Starke Verben', en: 'Strong verbs' },
        desc: { de: 'ging, las, sang … und „hat“ oder „ist“', en: 'ging, las, sang … and “hat” or “ist”' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
