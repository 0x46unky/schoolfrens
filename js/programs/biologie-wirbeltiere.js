// Biologie › Wirbeltiere (Kernlehrplan NRW G9, Inhaltsfeld 1; Beispiel-Lehrplan UV 5.2 und 5.3):
// Wirbeltierklassen, Merkmale, Nutztiere und ihre Wildformen, Angepasstheit von Säugetieren und Vögeln.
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
    ['Pinguin', 'penguin', 'vogel', { de: 'hat Federn und legt Eier mit Kalkschale – kann nur nicht fliegen', en: 'has feathers and lays eggs with a hard shell – it just cannot fly' }],
    ['Strauß', 'ostrich', 'vogel', { de: 'hat Federn – kann nur nicht fliegen', en: 'has feathers – it just cannot fly' }],
    ['Haushuhn', 'chicken', 'vogel'], ['Waldkauz', 'tawny owl', 'vogel'],
    ['Wal', 'whale', 'saeug', { de: 'atmet mit Lungen und säugt seine Jungen', en: 'breathes with lungs and feeds its young on milk' }],
    ['Delfin', 'dolphin', 'saeug', { de: 'atmet mit Lungen und säugt seine Jungen', en: 'breathes with lungs and feeds its young on milk' }],
    ['Fledermaus', 'bat', 'saeug', { de: 'hat Fell und säugt ihre Jungen – fliegt mit einer Flughaut', en: 'has fur and feeds its young on milk – flies with skin wings' }],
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
    ['fisch', 'haben eine Haut mit Knochenschuppen und Schleim', 'have skin with bony scales and slime'],
    ['amph', 'haben eine feuchte, nackte Haut mit Drüsen', 'have moist, bare skin with glands'],
    ['amph', 'Larven atmen mit Kiemen, Erwachsene mit Lunge und Haut', 'larvae breathe with gills, adults with lungs and skin'],
    ['amph', 'aus der Kaulquappe wird ein Frosch (Metamorphose)', 'a tadpole turns into a frog (metamorphosis)'],
    ['rept', 'haben eine trockene Haut mit Hornschuppen', 'have dry skin with horny scales'],
    ['rept', 'legen Eier mit ledriger Schale an Land', 'lay eggs with a leathery shell on land'],
    ['rept', 'häuten sich, weil die Hornhaut nicht mitwächst', 'shed their skin because it does not grow with them'],
    ['vogel', 'haben Federn', 'have feathers'],
    ['vogel', 'legen Eier mit harter Kalkschale', 'lay eggs with a hard chalky shell'],
    ['vogel', 'haben leichte, hohle Röhrenknochen', 'have light, hollow bones'],
    ['vogel', 'haben einen Schnabel ohne Zähne', 'have a beak without teeth'],
    ['saeug', 'haben Haare oder ein Fell', 'have hair or fur'],
    ['saeug', 'säugen ihre Jungen mit Milch', 'feed their young on milk'],
    ['saeug', 'die Jungen wachsen meist im Mutterleib heran', 'the young usually grow inside the mother'],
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
      prompt: L(ctx, { de: 'Welche Wirbeltiere …', en: 'Which vertebrates …' }),
      visual: () => el('div', { class: 'term small', text: `… ${text}` }),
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
    ['Hausschaf', 'sheep', 'Mufflon', 'mouflon'],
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
    ['Wolf', 'wolf', 'fleisch'], ['Hauskatze', 'house cat', 'fleisch'], ['Fuchs', 'fox', 'fleisch'], ['Löwe', 'lion', 'fleisch'],
    ['Schwein', 'pig', 'alles'], ['Wildschwein', 'wild boar', 'alles'], ['Mensch', 'human', 'alles'], ['Braunbär', 'brown bear', 'alles'],
  ];
  const TEETH = [
    ['pflanze', 'breite Backenzähne mit Schmelzfalten zum Zermahlen', 'broad molars with enamel ridges for grinding'],
    ['pflanze', 'das Rind hat oben keine Schneidezähne, sondern eine Hornplatte', 'a cow has no upper front teeth, only a hard pad'],
    ['fleisch', 'lange, spitze Eckzähne (Fangzähne) zum Festhalten der Beute', 'long, pointed canines to hold prey'],
    ['fleisch', 'Reißzähne, die wie eine Schere Fleisch zerschneiden', 'carnassial teeth that cut meat like scissors'],
    ['alles', 'Backenzähne mit Höckern – zum Kauen von Pflanzen und Fleisch', 'molars with bumps – for chewing plants and meat'],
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
    ['Seehund', 'seal', 'stromlinienförmiger Körper, dicke Speckschicht, Flossen statt Füßen', 'streamlined body, thick layer of blubber, flippers instead of feet'],
    ['Igel', 'hedgehog', 'Stacheln zum Schutz, hält im Winter Winterschlaf', 'spines for protection, hibernates in winter'],
    ['Pferd', 'horse', 'lange Beine mit Hufen – ein schnelles Fluchttier der Steppe', 'long legs with hooves – a fast prey animal of the grasslands'],
    ['Hauskatze', 'house cat', 'einziehbare Krallen, Zehengänger, schleicht sich lautlos an die Beute an', 'retractable claws, walks on its toes, sneaks up on prey silently'],
    ['Wolf', 'wolf', 'jagt im Rudel und verfolgt die Beute ausdauernd über weite Strecken', 'hunts in a pack and chases prey over long distances'],
    ['Eichhörnchen', 'squirrel', 'buschiger Schwanz zum Steuern beim Springen, scharfe Krallen zum Klettern', 'bushy tail for steering when jumping, sharp claws for climbing'],
    ['Buntspecht', 'great spotted woodpecker', 'Meißelschnabel, Stützschwanz und lange Zunge – holt Insekten aus dem Holz', 'chisel-shaped beak, stiff tail and long tongue – gets insects out of wood'],
    ['Stockente', 'mallard', 'Schwimmhäute zwischen den Zehen, eingefettetes Gefieder', 'webbed feet, oiled feathers'],
    ['Waldkauz', 'tawny owl', 'große Augen für die Nacht, lautloser Flug durch weiche Federränder', 'large eyes for the night, silent flight thanks to soft feather edges'],
    ['Mäusebussard', 'buzzard', 'Hakenschnabel und Krallen zum Greifen, scharfe Augen aus großer Höhe', 'hooked beak and gripping talons, sharp eyes from high up'],
    ['Pinguin', 'penguin', 'Flügel als Flossen, dichtes Gefieder und Fettschicht gegen Kälte', 'wings used as flippers, dense feathers and fat against the cold'],
    ['Dromedar', 'dromedary', 'kann lange ohne Wasser auskommen, breite Fußsohlen für den Sand', 'can go without water for a long time, broad feet for sand'],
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
