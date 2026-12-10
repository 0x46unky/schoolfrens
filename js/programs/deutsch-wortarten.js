// Deutsch › Wortarten & Wörter (Kernlehrplan NRW G9 Deutsch, Inhaltsfeld 1 Sprache, Wortebene: Wortarten
// unterscheiden, Komparation, Wortbildung (Komposition, Derivation), Wortfelder und -familien).
// Begriffe abgeglichen mit Wikipedia (Wortart, Adverb, Konjunktion, Präposition, Komparation, Komposition,
// Derivation, Wortfamilie, Wortfeld) und duden.de (Steigerungsformen; Dezember 2026). Beispielsätze sind eigene Sätze,
// in denen nur eindeutig bestimmbare Wörter abgefragt werden.
(() => {
  const { el, pick, shuffle } = UI;

  // ---------- Wortarten ----------
  const POS = {
    N: { de: 'Nomen', en: 'noun' }, V: { de: 'Verb', en: 'verb' }, ADJ: { de: 'Adjektiv', en: 'adjective' },
    ART: { de: 'Artikel', en: 'article' }, PRON: { de: 'Pronomen', en: 'pronoun' },
    KONJ: { de: 'Konjunktion', en: 'conjunction' }, ADV: { de: 'Adverb', en: 'adverb' }, PRAEP: { de: 'Präposition', en: 'preposition' },
  };
  const POS_HINT = {
    N: { de: 'Namen für Lebewesen, Dinge und Gedanken; großgeschrieben', en: 'names people, things and ideas; capitalised' },
    V: { de: 'sagt, was jemand tut oder was geschieht; wird konjugiert', en: 'says what someone does or what happens; is conjugated' },
    ADJ: { de: 'sagt, wie etwas ist; lässt sich meist steigern', en: 'says what something is like; can usually be compared' },
    ART: { de: 'Begleiter des Nomens (der, die, das, ein, eine)', en: 'goes with a noun (der, die, das, ein, eine)' },
    PRON: { de: 'steht für ein Nomen (ich, du, er, sie, es, wir …)', en: 'stands for a noun (ich, du, er, sie, es, wir …)' },
    KONJ: { de: 'verbindet Wörter oder Sätze (und, oder, aber; unterordnend: weil, dass …)', en: 'joins words or clauses (und, oder, aber; subordinating: weil, dass …)' },
    ADV: { de: 'sagt, wann, wo, wie oder wie sehr (heute, hier, gern, sehr …)', en: 'says when, where, how or how much (heute, hier, gern, sehr …)' },
    PRAEP: { de: 'steht vor einem Nomen und zeigt ein Verhältnis (auf, unter, mit …)', en: 'comes before a noun and shows a relation (auf, unter, mit …)' },
  };
  // Wort/WORTART; „/-“ = wird nicht abgefragt (z. B. Possessivartikel, Partikeln, Verschmelzungen wie „im“)
  const SENTENCES = [
    'Der/ART kleine/ADJ Hund/N spielt/V im/- Garten/N .',
    'Gestern/ADV kaufte/V ich/PRON einen/ART roten/ADJ Pullover/N .',
    'Lena/N und/KONJ Tim/N gehen/V oft/ADV ins/- Kino/N .',
    'Die/ART Katze/N schläft/V unter/PRAEP dem/ART Tisch/N .',
    'Wir/PRON bleiben/V zu/PRAEP Hause/N ,/- weil/KONJ es/PRON regnet/V .',
    'Er/PRON trinkt/V einen/ART warmen/ADJ Tee/N mit/PRAEP Honig/N .',
    'Die/ART alte/ADJ Brücke/N ist/V sehr/ADV lang/ADJ .',
    'Morgen/ADV schreiben/V wir/PRON eine/ART Klassenarbeit/N .',
    'Sie/PRON liest/V ein/ART spannendes/ADJ Buch/N ,/- aber/KONJ ihr/- Bruder/N spielt/V Fußball/N .',
    'Auf/PRAEP dem/ART Dach/N sitzt/V eine/ART schwarze/ADJ Amsel/N .',
    'Hier/ADV wohnt/V meine/- Freundin/N .',
    'Ich/PRON helfe/V dir/PRON gern/ADV .',
    'Die/ART Kinder/N rennen/V über/PRAEP die/ART grüne/ADJ Wiese/N .',
    'Mia/N malt/V ein/ART Bild/N oder/KONJ sie/PRON singt/V .',
    'Bald/ADV beginnen/V die/ART großen/ADJ Ferien/N .',
    'Der/ART müde/ADJ Bär/N schläft/V in/PRAEP seiner/- Höhle/N .',
  ].map(s => s.split(' ').map(t => { const i = t.lastIndexOf('/'); return { w: t.slice(0, i), tag: t.slice(i + 1) }; }));

  // Satz mit markiertem Wort (Index i)
  function marked(tokens, i) {
    const box = el('div', { class: 'term small' });
    tokens.forEach((t, k) => {
      const glue = /^[.,!?]$/.test(t.w) || k === 0 ? '' : ' ';
      if (glue) box.append(glue);
      box.append(k === i ? el('mark', { text: t.w }) : t.w);
    });
    return box;
  }

  function wortart(ctx) {
    const tokens = pick(SENTENCES);
    const idx = pick(tokens.map((t, k) => (POS[t.tag] ? k : -1)).filter(k => k >= 0));
    const tag = tokens[idx].tag;
    const keys = Object.keys(POS);
    return {
      ...Quiz.choice(ctx, {
        prompt: { de: 'Welche Wortart ist das markierte Wort?', en: 'Which word class is the marked word?' },
        answer: POS[tag], options: keys.map(k => POS[k]), note: POS_HINT[tag],
        key: `${tokens.map(t => t.w).join(' ')}#${idx}`, review: `${tokens[idx].w} → ${Quiz.L(ctx, POS[tag])}`,
      }),
      visual: () => marked(tokens, idx),
    };
  }

  // ---------- Steigerung (Komparation) ----------
  // [Positiv, Komparativ, Superlativ]
  const ADJS = [
    ['groß', 'größer', 'am größten'], ['alt', 'älter', 'am ältesten'],
    ['jung', 'jünger', 'am jüngsten'], ['warm', 'wärmer', 'am wärmsten'],
    ['kalt', 'kälter', 'am kältesten'], ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'],
    ['hoch', 'höher', 'am höchsten'], ['nah', 'näher', 'am nächsten'],
    ['kurz', 'kürzer', 'am kürzesten'], ['stark', 'stärker', 'am stärksten'], ['dunkel', 'dunkler', 'am dunkelsten'],
  ];
  const STUFE = [{ de: 'Positiv (Grundstufe)', en: 'positive' }, { de: 'Komparativ (1. Vergleichsstufe)', en: 'comparative' }, { de: 'Superlativ (2. Vergleichsstufe)', en: 'superlative' }];
  const plain = s => s.normalize('NFD').replace(/[̈]/g, '').normalize('NFC'); // ä → a

  function steigerung(ctx) {
    const a = pick(ADJS);
    if (Math.random() < 0.35) {
      const s = Math.floor(Math.random() * 3);
      return Quiz.choice(ctx, {
        prompt: { de: 'Welche Steigerungsstufe ist das?', en: 'Which degree of comparison is it?' },
        show: a[s], answer: STUFE[s], options: STUFE, key: `s${a[s]}`,
      });
    }
    const want = Math.random() < 0.6 ? 1 : 2;
    // falsche Formen: regelmäßig gebildet (ohne Umlaut bzw. „guter“), die andere Stufe, die Grundform
    const wrongs = want === 1
      ? [`${plain(a[0])}er`, a[2], a[0], `${a[0]}erer`]
      : [`am ${plain(a[0])}sten`, a[1], `am ${a[1]}sten`];
    return Quiz.choice(ctx, {
      prompt: want === 1 ? { de: 'Wie heißt der Komparativ?', en: 'What is the comparative?' } : { de: 'Wie heißt der Superlativ?', en: 'What is the superlative?' },
      show: a[0], answer: a[want], wrong: wrongs, key: `${want}${a[0]}`,
      review: `${a[0]} – ${a[1]} – ${a[2]}`,
    });
  }

  // ---------- Wortbildung, Wortfeld, Wortfamilie ----------
  const KOMP = { de: 'Zusammensetzung (Komposition)', en: 'compound (composition)' };
  const ABL = { de: 'Ableitung (Derivation)', en: 'derivation' };
  // Zusammensetzungen: [Wort, Bestimmungswort, Grundwort]
  const COMPOUNDS = [
    ['Haustür', 'Haus', 'Tür'], ['Schulbus', 'Schule', 'Bus'], ['Apfelbaum', 'Apfel', 'Baum'], ['Fußball', 'Fuß', 'Ball'],
    ['Regenschirm', 'Regen', 'Schirm'], ['Handschuh', 'Hand', 'Schuh'], ['Kühlschrank', 'kühl', 'Schrank'],
    ['Schreibtisch', 'schreiben', 'Tisch'], ['Sonnenblume', 'Sonne', 'Blume'], ['Taschenlampe', 'Tasche', 'Lampe'],
  ];
  // Ableitungen: [Wort, Wortbaustein]
  const DERIVED = [
    ['Freiheit', '-heit'], ['Schönheit', '-heit'], ['Kindheit', '-heit'], ['Fahrer', '-er'], ['Lehrerin', '-in'],
    ['unfreundlich', 'un-'], ['ungesund', 'un-'], ['Bäckerei', '-ei'], ['lesbar', '-bar'], ['Freundschaft', '-schaft'],
  ];
  const FAM = { de: 'Wortfamilie', en: 'word family' };
  const FELD = { de: 'Wortfeld', en: 'word field' };
  const GROUPS = [
    ['fahren, Fahrer, Fahrrad, Abfahrt', FAM], ['spielen, Spieler, Spielplatz, verspielt', FAM],
    ['schreiben, Schrift, Schreibtisch, Schreiber', FAM], ['lesen, Leser, lesbar, Lesebuch', FAM],
    ['gehen, laufen, rennen, schlendern', FELD], ['sagen, flüstern, rufen, schreien', FELD],
    ['schön, hübsch, herrlich, prächtig', FELD], ['Haus, Hütte, Villa, Wohnung', FELD],
  ];
  const GROUP_INFO = {
    fam: { de: 'Wörter mit demselben Wortstamm', en: 'words with the same stem' },
    feld: { de: 'Wörter mit ähnlicher Bedeutung, aber verschiedenem Stamm', en: 'words with similar meaning but different stems' },
  };

  function wortbildung(ctx) {
    const r = Math.random();
    if (r < 0.35) {
      const compound = Math.random() < 0.5;
      const w = compound ? pick(COMPOUNDS) : pick(DERIVED);
      return Quiz.choice(ctx, {
        prompt: { de: 'Wie ist dieses Wort gebildet?', en: 'How is this word formed?' }, show: w[0],
        answer: compound ? KOMP : ABL, options: [KOMP, ABL],
        note: compound ? `${w[1]} + ${w[2]}` : { de: `mit dem Wortbaustein ${w[1]}`, en: `with the affix ${w[1]}` },
      });
    }
    if (r < 0.7) {
      const c = pick(COMPOUNDS);
      return Quiz.choice(ctx, {
        prompt: { de: 'Was ist das Grundwort?', en: 'What is the base word (Grundwort)?' }, show: c[0],
        answer: c[2], wrong: [c[1], ...shuffle(COMPOUNDS.filter(x => x !== c)).slice(0, 2).map(x => x[2])],
        note: { de: 'das letzte Wort; es bestimmt die Wortart und den Artikel', en: 'the last part; it decides the word class and the article' },
        key: `g${c[0]}`,
      });
    }
    const [words, kind] = pick(GROUPS);
    return Quiz.choice(ctx, {
      prompt: { de: 'Wortfamilie oder Wortfeld?', en: 'Word family or word field?' }, show: words,
      answer: kind, options: [FAM, FELD], note: kind === FAM ? GROUP_INFO.fam : GROUP_INFO.feld, small: true,
    });
  }

  Quiz.register('deutsch', 'wortarten', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'wortart', icon: '🏷️', points: 10, next: wortart,
        title: { de: 'Wortarten erkennen', en: 'Word classes' },
        desc: { de: 'Nomen, Verb, Adjektiv, Artikel, Pronomen …', en: 'Noun, verb, adjective, article, pronoun …' } },
      { id: 'steigerung', icon: '📈', points: 10, next: steigerung,
        title: { de: 'Steigerung', en: 'Comparison' },
        desc: { de: 'gut – besser – am besten', en: 'gut – besser – am besten' } },
      { id: 'wortbildung', icon: '🧩', points: 15, next: wortbildung,
        title: { de: 'Wortbildung', en: 'Word formation' },
        desc: { de: 'Zusammensetzung, Ableitung, Wortfamilie, Wortfeld', en: 'Compounds, derivation, word families, word fields' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
