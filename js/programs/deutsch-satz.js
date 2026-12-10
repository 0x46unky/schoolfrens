// Deutsch › Satzglieder & Fälle (Kernlehrplan NRW G9 Deutsch, Inhaltsfeld 1, Satzebene: Prädikat, Subjekt,
// Objekt, Adverbial; Deklination – Kasus; Satzarten; Satzreihe und Satzgefüge). Begriffe und Frageproben
// abgeglichen mit Wikipedia (Satzglied, Kasus, Satzart, Satzgefüge, Satzreihe; Dezember 2026).
// Beispielsätze sind eigene, eindeutige Sätze.
(() => {
  const { el, pick } = UI;

  const ROLE = {
    S: { de: 'Subjekt', en: 'subject' }, P: { de: 'Prädikat', en: 'predicate' },
    AO: { de: 'Akkusativobjekt', en: 'accusative object' }, DO: { de: 'Dativobjekt', en: 'dative object' },
    ADV: { de: 'Adverbiale Bestimmung', en: 'adverbial' },
  };
  const ROLE_Q = {
    S: { de: 'Frage: Wer oder was …?', en: 'ask: Wer oder was …?' },
    P: { de: 'das Verb bzw. die Verbteile: Was tut jemand? Was geschieht?', en: 'the verb (or verb parts): what does someone do?' },
    AO: { de: 'Frage: Wen oder was …?', en: 'ask: Wen oder was …?' },
    DO: { de: 'Frage: Wem …?', en: 'ask: Wem …?' },
    ADV: { de: 'Frage: Wann? Wo? Wie? Warum?', en: 'ask: when? where? how? why?' },
  };
  // [Satzteil|ROLLE] … ; die Rollen sind so gewählt, dass die Antwort eindeutig ist
  const SENTENCES = [
    '[Der Hund|S] [bringt|P] [dem Jungen|DO] [den Ball|AO].',
    '[Am Morgen|ADV] [schenkt|P] [Lena|S] [ihrer Mutter|DO] [eine Blume|AO].',
    '[Die Kinder|S] [spielen|P] [im Garten|ADV].',
    '[Der Lehrer|S] [erklärt|P] [der Klasse|DO] [die Aufgabe|AO].',
    '[Gestern|ADV] [kaufte|P] [mein Vater|S] [ein neues Fahrrad|AO].',
    '[Die Katze|S] [schläft|P] [auf dem Sofa|ADV].',
    '[Ben|S] [hilft|P] [seinem Freund|DO].',
    '[Der Bäcker|S] [verkauft|P] [der Kundin|DO] [frische Brötchen|AO].',
    '[Nach der Schule|ADV] [besucht|P] [Mia|S] [ihre Oma|AO].',
    '[Das Mädchen|S] [liest|P] [ein spannendes Buch|AO].',
    '[Die Lehrerin|S] [gibt|P] [dem Schüler|DO] [ein Heft|AO].',
    '[Im Wald|ADV] [sieht|P] [Tim|S] [einen Fuchs|AO].',
    '[Der Ball|S] [gehört|P] [meinem Bruder|DO].',
    '[Oma|S] [backt|P] [am Sonntag|ADV] [einen Kuchen|AO].',
  ].map(s => [...s.matchAll(/\[([^|\]]+)\|(\w+)\]|([^[\]]+)/g)].map(m => (m[1] ? { w: m[1], tag: m[2] } : { w: m[3], tag: null })));

  function marked(parts, i) {
    return el('div', { class: 'term small' }, ...parts.map((p, k) => (k === i ? el('mark', { text: p.w }) : p.w)));
  }
  const tagged = parts => parts.map((p, k) => (p.tag ? k : -1)).filter(k => k >= 0);

  function satzglieder(ctx) {
    const parts = pick(SENTENCES);
    const i = pick(tagged(parts));
    const tag = parts[i].tag;
    return {
      ...Quiz.choice(ctx, {
        prompt: { de: 'Welches Satzglied ist markiert?', en: 'Which part of the sentence is marked?' },
        answer: ROLE[tag], options: Object.values(ROLE), note: ROLE_Q[tag],
        key: `${parts.map(p => p.w).join('')}#${i}`, review: `${parts[i].w} → ${Quiz.L(ctx, ROLE[tag])}`,
      }),
      visual: () => marked(parts, i),
    };
  }

  // ---------- Fälle ----------
  const CASES = [
    { de: 'Nominativ', en: 'nominative' }, { de: 'Genitiv', en: 'genitive' },
    { de: 'Dativ', en: 'dative' }, { de: 'Akkusativ', en: 'accusative' },
  ];
  const CASE_Q = ['Wer oder was?', 'Wessen?', 'Wem?', 'Wen oder was?'];
  const ROLE_CASE = { S: 0, DO: 2, AO: 3 };
  // Genitivattribute: [Satz mit [markiertem Teil]]
  const GENITIVE = [
    'Das Fahrrad [meines Bruders] ist rot.', 'Die Farbe [des Autos] gefällt mir.', 'Der Hut [des Mannes] fliegt weg.',
    'Das Haus [der Großeltern] ist alt.', 'Die Tasche [der Lehrerin] steht auf dem Tisch.', 'Der Schwanz [des Hundes] wedelt.',
  ].map(s => s.split(/\[|\]/).map((w, k) => ({ w, tag: k === 1 ? 'G' : null })));

  function faelle(ctx) {
    let parts, i, c;
    if (Math.random() < 0.25) {
      parts = pick(GENITIVE); i = 1; c = 1;
    } else {
      parts = pick(SENTENCES);
      const cand = tagged(parts).filter(k => parts[k].tag in ROLE_CASE);
      i = pick(cand); c = ROLE_CASE[parts[i].tag];
    }
    return {
      ...Quiz.choice(ctx, {
        prompt: { de: 'In welchem Fall steht der markierte Teil?', en: 'Which case is the marked part in?' },
        answer: CASES[c], options: CASES, note: CASE_Q[c],
        key: `f${parts.map(p => p.w).join('')}#${i}`, review: `${parts[i].w} → ${Quiz.L(ctx, CASES[c])} (${CASE_Q[c]})`,
      }),
      visual: () => marked(parts, i),
    };
  }

  // ---------- Satzarten, Satzreihe, Satzgefüge ----------
  const TYPES = [{ de: 'Aussagesatz', en: 'statement' }, { de: 'Fragesatz', en: 'question' }, { de: 'Aufforderungssatz', en: 'command' }];
  const TYPED = [
    ['Wir gehen heute ins Kino', 0], ['Der Zug kommt um acht Uhr an', 0], ['Mein Bruder spielt Gitarre', 0],
    ['Kommst du morgen mit', 1], ['Wann beginnt die Schule', 1], ['Hast du deine Hausaufgaben gemacht', 1],
    ['Mach bitte das Fenster zu', 2], ['Räum dein Zimmer auf', 2], ['Hört mir bitte zu', 2],
  ];
  const REIHE = { de: 'Satzreihe (Hauptsatz + Hauptsatz)', en: 'compound sentence (main + main clause)' };
  const GEF = { de: 'Satzgefüge (Hauptsatz + Nebensatz)', en: 'complex sentence (main + subordinate clause)' };
  const COMPOUND = [
    ['Es regnet, deshalb bleiben wir drinnen.', REIHE], ['Ich lese ein Buch und mein Bruder spielt.', REIHE],
    ['Die Sonne scheint, aber es ist kalt.', REIHE], ['Tim kocht, denn er hat Hunger.', REIHE],
    ['Wir bleiben drinnen, weil es regnet.', GEF], ['Ich weiß, dass du recht hast.', GEF],
    ['Als es dunkel wurde, gingen wir nach Hause.', GEF], ['Wenn du Zeit hast, komm vorbei.', GEF],
  ];

  function satzarten(ctx) {
    if (Math.random() < 0.5) {
      const [s, t] = pick(TYPED);
      return Quiz.choice(ctx, {
        prompt: { de: 'Welche Satzart ist das? (Satzzeichen fehlt)', en: 'Which type of sentence is it? (punctuation missing)' },
        show: `${s} …`, small: true, answer: TYPES[t], options: TYPES,
        note: ['.', '?', '!'][t] === '.' ? { de: 'endet mit Punkt', en: 'ends with a full stop' } : t === 1 ? { de: 'endet mit Fragezeichen', en: 'ends with a question mark' } : { de: 'endet meist mit Ausrufezeichen', en: 'usually ends with an exclamation mark' },
      });
    }
    const [s, kind] = pick(COMPOUND);
    return Quiz.choice(ctx, {
      prompt: { de: 'Satzreihe oder Satzgefüge?', en: 'Compound or complex sentence?' },
      show: s, small: true, answer: kind, options: [REIHE, GEF],
      note: kind === GEF ? { de: 'im Nebensatz steht das Verb meist am Ende', en: 'in the subordinate clause the verb usually comes last' } : null,
    });
  }

  Quiz.register('deutsch', 'satz', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'satzglieder', icon: '🧱', points: 15, next: satzglieder,
        title: { de: 'Satzglieder', en: 'Parts of a sentence' },
        desc: { de: 'Subjekt, Prädikat, Objekte, Adverbiale', en: 'Subject, predicate, objects, adverbials' } },
      { id: 'faelle', icon: '❓', points: 15, next: faelle,
        title: { de: 'Die vier Fälle', en: 'The four cases' },
        desc: { de: 'Nominativ, Genitiv, Dativ, Akkusativ', en: 'Nominative, genitive, dative, accusative' } },
      { id: 'satzarten', icon: '❗', points: 10, next: satzarten,
        title: { de: 'Satzarten', en: 'Sentence types' },
        desc: { de: 'Aussage, Frage, Aufforderung; Satzreihe, Satzgefüge', en: 'Statement, question, command; compound, complex' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
