// Deutsch › Märchen, Fabel & Gedicht (Kernlehrplan NRW G9 Deutsch, Inhaltsfeld 2 Texte: Märchen, Fabeln,
// Gedichte – Reim, Strophe, einfache Bildlichkeit; Inhaltsfeld 1: Metapher, Personifikation, Vergleich;
// Textfunktionen appellieren, argumentieren, berichten, beschreiben, erklären). Merkmale abgeglichen mit
// Wikipedia (Märchen, Fabel, Reimschema, Paarreim, Kreuzreim, umarmender Reim, Vers, Strophe, Metapher,
// Personifikation, Vergleich (Rhetorik); Dezember 2026). Alle Gedichtstrophen sind eigene Texte.
(() => {
  const { el, pick } = UI;

  // ---------- Märchen oder Fabel ----------
  const M = { de: 'Märchen', en: 'fairy tale' };
  const F = { de: 'Fabel', en: 'fable' };
  const GENRE = [
    [M, { de: 'beginnt oft mit „Es war einmal …“', en: 'often begins with “Once upon a time …”' }],
    [M, { de: 'Zauberei und Wunder kommen vor', en: 'magic and miracles happen' }],
    [M, { de: 'oft dreiteiliger Aufbau, z. B. drei Brüder oder drei Aufgaben', en: 'often built in threes, e.g. three brothers or three tasks' }],
    [M, { de: 'Ort und Zeit bleiben unbestimmt („in einem fernen Land“)', en: 'time and place are vague (“in a faraway land”)' }],
    [M, { de: 'am Ende wird das Gute belohnt und das Böse bestraft', en: 'in the end good is rewarded and evil punished' }],
    [F, { de: 'Tiere handeln und sprechen wie Menschen', en: 'animals act and talk like people' }],
    [F, { de: 'die Tiere stehen für Eigenschaften, z. B. der listige Fuchs', en: 'the animals stand for traits, e.g. the cunning fox' }],
    [F, { de: 'am Ende steht oft eine Lehre (Moral)', en: 'often ends with a lesson (moral)' }],
    [F, { de: 'kurze Erzählung, die zeigt, wie man sich verhalten oder nicht verhalten sollte', en: 'a short story that shows how to behave or not to behave' }],
  ];
  function gattung(ctx) {
    const [g, text] = pick(GENRE);
    return Quiz.choice(ctx, {
      prompt: { de: 'Märchen oder Fabel – wozu passt das Merkmal?', en: 'Fairy tale or fable – which has this feature?' },
      show: text, small: true, answer: g, options: [M, F],
    });
  }

  // ---------- Gedicht: Reimschema und Begriffe ----------
  const PAAR = { de: 'Paarreim (aabb)', en: 'rhyming couplets (aabb)' };
  const KREUZ = { de: 'Kreuzreim (abab)', en: 'alternate rhyme (abab)' };
  const UMARM = { de: 'umarmender Reim (abba)', en: 'enclosed rhyme (abba)' };
  const STANZAS = [
    [PAAR, 'Im Garten blüht ein Baum,\nich sehe ihn im Traum.\nDer Wind spielt mit dem Blatt,\nbis er genug davon hat.'],
    [PAAR, 'Die Katze liegt im Licht,\nsie rührt sich lange nicht.\nDann springt sie auf das Dach\nund alle schauen nach.'],
    [KREUZ, 'Der Herbst ist bunt und weit,\ndie Blätter fallen sacht,\nes kommt die kühle Zeit,\nund früher kommt die Nacht.'],
    [KREUZ, 'Im Winter fällt der Schnee,\ndie Kinder bauen schnell\nam kalten, stillen See\nein Haus aus Eis so hell.'],
    [UMARM, 'Am Bach, da steht ein Haus\nmit Fenstern blau und klein,\ndort scheint der Mondenschein\nund schaut zur Tür hinaus.'],
    [UMARM, 'Ein kleiner Stern erwacht,\ner funkelt hell und klar,\nso wie er immer war,\nin jeder dunklen Nacht.'],
  ];
  const TERMS = [
    [{ de: 'Vers', en: 'line (verse)' }, { de: 'eine Gedichtzeile', en: 'one line of a poem' }],
    [{ de: 'Strophe', en: 'stanza' }, { de: 'ein Abschnitt aus mehreren Versen', en: 'a section made of several lines' }],
    [{ de: 'Reim', en: 'rhyme' }, { de: 'Gleichklang am Ende von Wörtern, z. B. Haus – Maus', en: 'same sound at the end of words, e.g. Haus – Maus' }],
    [{ de: 'lyrisches Ich', en: 'lyrical I (speaker)' }, { de: 'die Stimme, die im Gedicht spricht', en: 'the voice that speaks in the poem' }],
  ];
  function gedicht(ctx) {
    if (Math.random() < 0.7) {
      const [scheme, text] = pick(STANZAS);
      return {
        ...Quiz.choice(ctx, {
          prompt: { de: 'Welches Reimschema hat die Strophe?', en: 'What is the rhyme scheme of this stanza?' },
          answer: scheme, options: [PAAR, KREUZ, UMARM], key: text.slice(0, 20),
          review: `${text.split('\n')[0]} … → ${Quiz.L(ctx, scheme)}`,
        }),
        visual: () => el('div', { class: 'term small verse', text: text }),
      };
    }
    return Quiz.pair(ctx, TERMS, { prompt: { de: 'Welcher Begriff passt?', en: 'Which term fits?' }, reverse: true, small: true });
  }

  // ---------- Sprachliche Bilder ----------
  const VGL = { de: 'Vergleich', en: 'simile' };
  const PERS = { de: 'Personifikation', en: 'personification' };
  const MET = { de: 'Metapher', en: 'metaphor' };
  const IMAGES = [
    [VGL, 'Er ist stark wie ein Bär.'], [VGL, 'Ihre Augen leuchten wie Sterne.'], [VGL, 'Der See glänzt wie ein Spiegel.'],
    [VGL, 'Er ist schneller als der Wind.'],
    [PERS, 'Der Wind singt ein leises Lied.'], [PERS, 'Die Sonne lacht vom Himmel.'], [PERS, 'Der alte Baum seufzt im Sturm.'],
    [PERS, 'Der Mond schaut neugierig ins Zimmer.'],
    [MET, 'Das Kamel ist ein Wüstenschiff.'], [MET, 'Die enge Brücke ist ein Flaschenhals für den Verkehr.'],
    [MET, 'Der Zahn der Zeit hat das alte Haus zerstört.'], [MET, 'Mein Bruder ist ein Angsthase.'],
  ];
  const IMG_NOTE = new Map([
    [VGL, { de: 'zwei Dinge werden mit „wie“ oder „als“ verglichen', en: 'two things are compared with “wie” or “als”' }],
    [PERS, { de: 'Dingen, Pflanzen oder Tieren werden menschliche Züge gegeben', en: 'things, plants or animals are given human traits' }],
    [MET, { de: 'ein Wort wird in übertragener Bedeutung gebraucht – ohne „wie“', en: 'a word is used in a figurative sense – without “wie”' }],
  ]);
  function bilder(ctx) {
    const [kind, s] = pick(IMAGES);
    return Quiz.choice(ctx, {
      prompt: { de: 'Welches sprachliche Bild ist das?', en: 'Which figure of speech is it?' },
      show: s, small: true, answer: kind, options: [VGL, PERS, MET], note: IMG_NOTE.get(kind),
    });
  }

  // ---------- Textfunktionen ----------
  const FUNC = {
    app: { de: 'appellieren', en: 'appeal' }, arg: { de: 'argumentieren', en: 'argue' },
    ber: { de: 'berichten', en: 'report' }, bes: { de: 'beschreiben', en: 'describe' }, erk: { de: 'erklären', en: 'explain' },
  };
  const FUNC_TEXTS = [
    ['app', 'Macht mit beim Schulfest und bringt einen Kuchen mit!'], ['app', 'Bitte schaltet das Licht aus, wenn ihr den Raum verlasst.'],
    ['arg', 'Wir sollten länger Pause haben, weil wir uns danach besser konzentrieren können.'],
    ['arg', 'Haustiere sind gut für Kinder, denn sie lernen dabei, Verantwortung zu übernehmen.'],
    ['ber', 'Am Montag um 10 Uhr fiel in der Turnhalle der Strom aus. Der Hausmeister behob den Fehler nach einer Stunde.'],
    ['ber', 'Gestern gewann die Klasse 5b das Fußballturnier mit 3:1 gegen die 5a.'],
    ['bes', 'Der Rucksack ist blau, hat zwei Seitentaschen und einen silbernen Reißverschluss.'],
    ['bes', 'Meine Katze hat ein weißes Fell, grüne Augen und einen schwarzen Fleck auf der Nase.'],
    ['erk', 'Ein Regenbogen entsteht, wenn Sonnenlicht in Regentropfen gebrochen wird.'],
    ['erk', 'Pflanzen brauchen Licht, weil sie damit Traubenzucker herstellen.'],
  ];
  function funktion(ctx) {
    const [f, s] = pick(FUNC_TEXTS);
    return Quiz.choice(ctx, {
      prompt: { de: 'Was will dieser Text vor allem?', en: 'What does this text mainly do?' },
      show: s, small: true, answer: FUNC[f], options: Object.values(FUNC),
    });
  }

  Quiz.register('deutsch', 'texte', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'gattung', icon: '🧚', points: 10, next: gattung,
        title: { de: 'Märchen oder Fabel', en: 'Fairy tale or fable' },
        desc: { de: 'Typische Merkmale erkennen', en: 'Recognise typical features' } },
      { id: 'gedicht', icon: '🎶', points: 15, next: gedicht,
        title: { de: 'Gedichte', en: 'Poems' },
        desc: { de: 'Paarreim, Kreuzreim, umarmender Reim; Vers und Strophe', en: 'Rhyme schemes; line and stanza' } },
      { id: 'bilder', icon: '🖼️', points: 15, next: bilder,
        title: { de: 'Sprachliche Bilder', en: 'Figures of speech' },
        desc: { de: 'Vergleich, Personifikation, Metapher', en: 'Simile, personification, metaphor' } },
      { id: 'funktion', icon: '🎯', points: 15, next: funktion,
        title: { de: 'Textfunktionen', en: 'Text functions' },
        desc: { de: 'appellieren, argumentieren, berichten, beschreiben, erklären', en: 'appeal, argue, report, describe, explain' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
