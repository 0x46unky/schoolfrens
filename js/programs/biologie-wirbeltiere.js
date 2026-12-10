// Biologie › Wirbeltiere (Kernlehrplan NRW G9, Inhaltsfeld 1; Beispiel-Lehrplan UV 5.2 und 5.3):
// Wirbeltierklassen, Merkmale, Nutztiere und ihre Wildformen, Angepasstheit von Säugetieren und Vögeln.
// Alle Aussagen sind mit Wikipedia-Artikeln abgeglichen (Dezember 2026); ungenaue oder nicht belegbare wurden entfernt.
(() => {
  const { el, pick, shuffle, sample } = UI;
  const L = (ctx, o) => (typeof o === 'string' ? o : o[ctx.lang] || o.de);
  const term = text => () => el('div', { class: 'term', text });

  // ---------- Wirbeltierklassen ----------
  const CLASSES = {
    fisch: { de: 'Fische', en: 'Fish' },
    amph: { de: 'Amphibien (Lurche)', en: 'Amphibians' },
    rept: { de: 'Reptilien (Kriechtiere)', en: 'Reptiles' },
    vogel: { de: 'Vögel', en: 'Birds' },
    saeug: { de: 'Säugetiere', en: 'Mammals' },
  };
  const ORDER = ['fisch', 'amph', 'rept', 'vogel', 'saeug'];

  // Tier: [de, en, Klasse, Hinweis für die Fehlerliste (optional)]
  const ANIMALS = [
    ['Forelle', 'trout', 'fisch'], ['Karpfen', 'carp', 'fisch'], ['Hering', 'herring', 'fisch'],
    ['Hai', 'shark', 'fisch', { de: 'atmet mit Kiemen', en: 'breathes with gills' }],
    ['Seepferdchen', 'seahorse', 'fisch', { de: 'atmet mit Kiemen, hat Flossen', en: 'breathes with gills, has fins' }],
    ['Aal', 'eel', 'fisch', { de: 'atmet mit Kiemen', en: 'breathes with gills' }],
    ['Hecht', 'pike', 'fisch'], ['Goldfisch', 'goldfish', 'fisch'],
    ['Grasfrosch', 'common frog', 'amph'], ['Erdkröte', 'common toad', 'amph'],
    ['Feuersalamander', 'fire salamander', 'amph', { de: 'feuchte, nackte Haut – Larven im Wasser', en: 'moist, bare skin – larvae live in water' }],
    ['Bergmolch', 'alpine newt', 'amph'], ['Laubfrosch', 'tree frog', 'amph'],
    ['Zauneidechse', 'sand lizard', 'rept'],
    ['Blindschleiche', 'slow worm', 'rept', { de: 'eine Echse ohne Beine, keine Schlange', en: 'a legless lizard, not a snake' }],
    ['Ringelnatter', 'grass snake', 'rept'], ['Kreuzotter', 'adder', 'rept'], ['Krokodil', 'crocodile', 'rept'],
    ['Schildkröte', 'tortoise', 'rept', { de: 'Hornschuppen, Eier an Land', en: 'horny scales, lays eggs on land' }],
    ['Chamäleon', 'chameleon', 'rept'],
    ['Amsel', 'blackbird', 'vogel'], ['Mäusebussard', 'buzzard', 'vogel'], ['Stockente', 'mallard', 'vogel'],
    ['Pinguin', 'penguin', 'vogel', { de: 'hat Federn und einen Schnabel – kann nur nicht fliegen', en: 'has feathers and a beak – it just cannot fly' }],
    ['Strauß', 'ostrich', 'vogel', { de: 'hat Federn – kann nur nicht fliegen', en: 'has feathers – it just cannot fly' }],
    ['Haushuhn', 'chicken', 'vogel'], ['Waldkauz', 'tawny owl', 'vogel'],
    ['Wal', 'whale', 'saeug', { de: 'atmet mit Lungen und säugt seine Jungen', en: 'breathes with lungs and feeds its young on milk' }],
    ['Delfin', 'dolphin', 'saeug', { de: 'atmet mit Lungen und säugt seine Jungen', en: 'breathes with lungs and feeds its young on milk' }],
    ['Fledermaus', 'bat', 'saeug', { de: 'säugt ihre Jungen – fliegt mit einer Flughaut', en: 'feeds its young on milk – flies with skin wings' }],
    ['Seehund', 'seal', 'saeug'], ['Maulwurf', 'mole', 'saeug'], ['Igel', 'hedgehog', 'saeug'],
    ['Hund', 'dog', 'saeug'], ['Pferd', 'horse', 'saeug'], ['Känguru', 'kangaroo', 'saeug'], ['Mensch', 'human', 'saeug'],
  ];

  function klasse(ctx) {
    const [de, en, c, hint] = pick(ANIMALS);
    const name = ctx.lang === 'de' ? de : en;
    const right = L(ctx, CLASSES[c]);
    return {
      prompt: L(ctx, { de: 'Zu welcher Wirbeltierklasse gehört …', en: 'Which vertebrate class does it belong to?' }),
      visual: term(name),
      answer: c, answerLabel: hint ? `${right} – ${L(ctx, hint)}` : right,
      choices: ORDER.map(k => ({ label: L(ctx, CLASSES[k]), value: k })),
      key: de, review: `${name} → ${right}`,
    };
  }

  // ---------- Merkmale (jedes passt nur zu einer Klasse) ----------
  const FEATURES = [
    ['fisch', 'atmen ihr ganzes Leben mit Kiemen', 'breathe with gills all their lives'],
    ['fisch', 'bewegen sich mit Flossen fort', 'move with fins'],
    ['fisch', 'umfassen Knochenfische (z. B. Forelle) und Knorpelfische (z. B. Hai)', 'include bony fish like trout and cartilaginous fish like sharks'],
    ['amph', 'haben eine feuchte, nackte Haut mit Drüsen', 'have moist, bare skin with glands'],
    ['amph', 'atmen als Larven mit Kiemen, als erwachsene Tiere meist mit Lunge und Haut', 'breathe with gills as larvae and mostly with lungs and skin as adults'],
    ['amph', 'umfassen Frösche, Kröten, Molche und Salamander', 'include frogs, toads, newts and salamanders'],
    ['amph', 'verwandeln sich von der Larve zum erwachsenen Tier (aus der Kaulquappe wird ein Frosch)', 'change from larva to adult (a tadpole turns into a frog)'],
    ['rept', 'haben eine trockene Haut mit Hornschuppen', 'have dry skin with horny scales'],
    ['rept', 'umfassen Echsen, Schlangen, Schildkröten und Krokodile', 'include lizards, snakes, turtles and crocodiles'],
    ['vogel', 'haben Federn', 'have feathers'],
    ['vogel', 'haben leichte, hohle Röhrenknochen', 'have light, hollow bones'],
    ['vogel', 'haben einen Schnabel ohne Zähne', 'have a beak without teeth'],
    ['saeug', 'haben meist Haare oder ein Fell (Wale sind fast haarlos)', 'mostly have hair or fur (whales are almost hairless)'],
    ['saeug', 'säugen ihre Jungen mit Milch', 'feed their young on milk'],
    ['saeug', 'lassen ihre Jungen meist im Mutterleib heranwachsen', 'mostly let their young grow inside the mother'],
  ];
  // Körpertemperatur: gilt für mehrere Klassen → eigene Frage mit zwei Antworten
  const WARM = { fisch: false, amph: false, rept: false, vogel: true, saeug: true };

  function merkmale(ctx) {
    if (Math.random() < 0.25) {
      const c = pick(ORDER);
      const warm = WARM[c];
      const lbl = { warm: L(ctx, { de: 'gleichwarm', en: 'warm-blooded' }), kalt: L(ctx, { de: 'wechselwarm', en: 'cold-blooded' }) };
      const answer = warm ? 'warm' : 'kalt';
      const expl = warm
        ? L(ctx, { de: 'Körpertemperatur bleibt immer gleich', en: 'body temperature always stays the same' })
        : L(ctx, { de: 'Körpertemperatur richtet sich nach der Umgebung', en: 'body temperature depends on the surroundings' });
      return {
        prompt: L(ctx, { de: 'Gleichwarm oder wechselwarm?', en: 'Warm-blooded or cold-blooded?' }),
        visual: term(L(ctx, CLASSES[c])),
        answer, answerLabel: `${lbl[answer]} – ${expl}`,
        choices: [{ label: lbl.warm, value: 'warm' }, { label: lbl.kalt, value: 'kalt' }],
        key: `w${c}`, review: `${L(ctx, CLASSES[c])}: ${lbl[answer]}`,
      };
    }
    const [c, de, en] = pick(FEATURES);
    const text = ctx.lang === 'de' ? de : en;
    return {
      prompt: L(ctx, { de: 'Welche Wirbeltierklasse ist gemeint?', en: 'Which vertebrate class is meant?' }),
      visual: () => el('div', { class: 'term small', text: L(ctx, { de: `Sie ${text}.`, en: `They ${text}.` }) }),
      answer: c, answerLabel: L(ctx, CLASSES[c]),
      choices: ORDER.map(k => ({ label: L(ctx, CLASSES[k]), value: k })),
      key: de, review: `${L(ctx, CLASSES[c])}: ${text}`,
    };
  }

  // ---------- Nutztiere: Wildform und Ernährung ----------
  const WILD = [
    ['Hund', 'dog', 'Wolf', 'wolf'],
    ['Hausschwein', 'domestic pig', 'Wildschwein', 'wild boar'],
    ['Hausrind', 'cattle', 'Auerochse', 'aurochs'],
    ['Haushuhn', 'chicken', 'Bankivahuhn', 'red junglefowl'],
    ['Hausschaf', 'sheep', 'Armenisches Mufflon (Wildschaf)', 'Armenian mouflon (wild sheep)'],
    ['Hausziege', 'goat', 'Bezoarziege', 'wild goat (bezoar)'],
    ['Hauskatze', 'house cat', 'Falbkatze (Afrikanische Wildkatze)', 'African wildcat'],
    ['Hausente', 'domestic duck', 'Stockente', 'mallard'],
    ['Hausgans', 'domestic goose', 'Graugans', 'greylag goose'],
    ['Hauskaninchen', 'pet rabbit', 'Wildkaninchen', 'wild rabbit'],
  ];
  const DIET = {
    pflanze: { de: 'Pflanzenfresser', en: 'herbivore' },
    fleisch: { de: 'Fleischfresser', en: 'carnivore' },
    alles: { de: 'Allesfresser', en: 'omnivore' },
  };
  const EATERS = [
    ['Rind', 'cow', 'pflanze'], ['Pferd', 'horse', 'pflanze'], ['Schaf', 'sheep', 'pflanze'], ['Kaninchen', 'rabbit', 'pflanze'],
    ['Reh', 'roe deer', 'pflanze'], ['Ziege', 'goat', 'pflanze'],
    ['Wolf', 'wolf', 'fleisch'], ['Hauskatze', 'house cat', 'fleisch'], ['Löwe', 'lion', 'fleisch'],
    ['Schwein', 'pig', 'alles'], ['Wildschwein', 'wild boar', 'alles'], ['Mensch', 'human', 'alles'],
    ['Braunbär', 'brown bear', 'alles'], ['Rotfuchs', 'red fox', 'alles'],
  ];
  const TEETH = [
    ['pflanze', 'breite Schneidezähne zum Abschneiden, kleine oder fehlende Eckzähne, breite Backenzähne', 'broad front teeth for cutting, small or no canines, broad molars'],
    ['fleisch', 'vergrößerte, spitze Eckzähne', 'enlarged, pointed canines'],
    ['alles', 'Backenzähne mit Höckern', 'molars with bumps'],
  ];

  function nutztiere(ctx) {
    const r = Math.random();
    if (r < 0.45) {
      const item = pick(WILD);
      const [de, en, wde, wen] = item;
      const name = ctx.lang === 'de' ? de : en;
      const wild = ctx.lang === 'de' ? wde : wen;
      const others = sample(WILD.filter(w => w !== item), 3);
      return {
        prompt: L(ctx, { de: 'Von welchem Wildtier stammt es ab?', en: 'Which wild animal is it descended from?' }),
        visual: term(name),
        answer: wde, answerLabel: wild,
        choices: shuffle([item, ...others]).map(w => ({ label: ctx.lang === 'de' ? w[2] : w[3], value: w[2] })),
        key: `z${de}`, review: `${name} ← ${wild}`,
      };
    }
    const choices = Object.keys(DIET).map(k => ({ label: L(ctx, DIET[k]), value: k }));
    if (r < 0.75) {
      const [de, en, d] = pick(EATERS);
      const name = ctx.lang === 'de' ? de : en;
      return {
        prompt: L(ctx, { de: 'Was für ein Fresser ist das?', en: 'What kind of eater is it?' }),
        visual: term(name),
        answer: d, answerLabel: L(ctx, DIET[d]),
        choices, key: `e${de}`, review: `${name}: ${L(ctx, DIET[d])}`,
      };
    }
    const [d, de, en] = pick(TEETH);
    const text = ctx.lang === 'de' ? de : en;
    return {
      prompt: L(ctx, { de: 'Zu welchem Gebiss passt das?', en: 'Which type of teeth is this?' }),
      visual: () => el('div', { class: 'term small', text }),
      answer: d, answerLabel: L(ctx, DIET[d]),
      choices, key: `g${de}`, review: `${text} → ${L(ctx, DIET[d])}`,
    };
  }

  // ---------- Angepasstheit von Säugetieren und Vögeln ----------
  const ADAPT = [
    ['Maulwurf', 'mole', 'Vorderbeine wie Schaufeln, samtiges Fell ohne Strich – lebt unter der Erde', 'front legs like shovels, velvety fur – lives underground'],
    ['Fledermaus', 'bat', 'Flughaut zwischen den langen Fingern, orientiert sich nachts mit Ultraschall', 'skin wings between long fingers, finds its way at night with ultrasound'],
    ['Igel', 'hedgehog', 'Stacheln zum Schutz, hält im Winter Winterschlaf', 'spines for protection, hibernates in winter'],
    ['Hauskatze', 'house cat', 'einziehbare Krallen, Zehengänger, schleicht sich lautlos an die Beute an', 'retractable claws, walks on its toes, sneaks up on prey silently'],
    ['Wolf', 'wolf', 'jagt im Rudel und hetzt die Beute meist über ein bis zwei Kilometer', 'hunts in a pack and chases prey, usually for one or two kilometres'],
    ['Eichhörnchen', 'squirrel', 'der Schwanz hilft beim Klettern beim Balancieren und dient beim Springen als Steuer', 'its tail helps it balance when climbing and steer when jumping'],
    ['Buntspecht', 'great spotted woodpecker', 'stützt sich mit den Schwanzfedern ab; eine federnde Verbindung zwischen Schnabel und Schädel dämpft die Schläge', 'props itself up on its tail feathers; a springy joint between beak and skull absorbs the blows'],
    ['Stockente', 'mallard', 'Schwimmhäute; fettet ihr Gefieder mit dem Fett aus der Bürzeldrüse ein', 'webbed feet; oils its feathers with fat from its preen gland'],
    ['Waldkauz', 'tawny owl', 'vor allem nachts aktiv und fliegt fast lautlos', 'active mainly at night and flies almost silently'],
    ['Pinguin', 'penguin', 'Flügel als Flossen, dichtes Gefieder und Fettschicht gegen Kälte', 'wings used as flippers, dense feathers and fat against the cold'],
    ['Dromedar', 'dromedary', 'kommt lange ohne Wasser aus; der Höcker speichert Fett, kein Wasser', 'can go without water for a long time; its hump stores fat, not water'],
  ];

  function angepasst(ctx) {
    const item = pick(ADAPT);
    const [de, en, tde, ten] = item;
    const name = ctx.lang === 'de' ? de : en;
    const text = ctx.lang === 'de' ? tde : ten;
    const others = sample(ADAPT.filter(a => a !== item), 3);
    return {
      prompt: L(ctx, { de: 'Welches Tier ist so angepasst?', en: 'Which animal is adapted like this?' }),
      visual: () => el('div', { class: 'term small', text }),
      answer: de, answerLabel: name,
      choices: shuffle([item, ...others]).map(a => ({ label: ctx.lang === 'de' ? a[0] : a[1], value: a[0] })),
      key: de, review: `${name}: ${text}`,
    };
  }

  Quiz.register('biologie', 'wirbeltiere', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'klasse', icon: '🐸', points: 10, next: klasse,
        title: { de: 'Wirbeltierklassen', en: 'Vertebrate classes' },
        desc: { de: 'Fisch, Amphibie, Reptil, Vogel oder Säugetier?', en: 'Fish, amphibian, reptile, bird or mammal?' } },
      { id: 'merkmale', icon: '🪶', points: 15, next: merkmale,
        title: { de: 'Merkmale', en: 'Features' },
        desc: { de: 'Atmung, Haut, Eier, Körpertemperatur', en: 'Breathing, skin, eggs, body temperature' } },
      { id: 'nutztiere', icon: '🐄', points: 15, next: nutztiere,
        title: { de: 'Nutztiere & Gebisse', en: 'Farm animals & teeth' },
        desc: { de: 'Wildformen, Pflanzen-, Fleisch- und Allesfresser', en: 'Wild ancestors, herbivores, carnivores, omnivores' } },
      { id: 'angepasst', icon: '🦔', points: 20, next: angepasst,
        title: { de: 'Angepasstheit', en: 'Adaptation' },
        desc: { de: 'Wie Säugetiere und Vögel an ihren Lebensraum angepasst sind', en: 'How mammals and birds are adapted to where they live' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
