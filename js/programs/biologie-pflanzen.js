// Biologie › Pflanzen (Kernlehrplan NRW G9, Inhaltsfeld 1: Samenpflanzen; Beispiel-Lehrplan UV 5.4 und 5.5):
// Blütenteile, Pflanzenorgane, Fotosynthese und Keimung, Bestäubung und Ausbreitung.
// Aussagen abgeglichen mit Wikipedia (Blüte, Wurzel, Sprossachse, Stoma, Photosynthese, Keimung,
// Samenausbreitung, Anemophilie, Elaiosom, Springkräuter, Linden, Ahorne, Kokospalme; Dezember 2026).
(() => {
  const { pick, svg } = UI;

  // ---------- Blüte als Bild ----------
  const PARTS = {
    kelch: { de: 'Kelchblatt', en: 'sepal' },
    krone: { de: 'Kronblatt', en: 'petal' },
    beutel: { de: 'Staubbeutel', en: 'anther' },
    faden: { de: 'Staubfaden', en: 'filament' },
    narbe: { de: 'Narbe', en: 'stigma' },
    griffel: { de: 'Griffel', en: 'style' },
    knoten: { de: 'Fruchtknoten', en: 'ovary' },
  };
  const PART_INFO = {
    kelch: { de: 'schützt die Knospe', en: 'protects the bud' },
    krone: { de: 'lockt mit seiner Farbe Insekten an', en: 'attracts insects with its colour' },
    beutel: { de: 'bildet den Pollen', en: 'produces the pollen' },
    faden: { de: 'trägt den Staubbeutel; beide zusammen sind das Staubblatt', en: 'holds the anther; together they form the stamen' },
    narbe: { de: 'nimmt den Pollen auf', en: 'receives the pollen' },
    griffel: { de: 'verbindet Narbe und Fruchtknoten', en: 'connects stigma and ovary' },
    knoten: { de: 'enthält die Samenanlagen', en: 'contains the ovules' },
  };

  function flower(mark) {
    const s = svg('svg', { viewBox: '0 0 320 230', width: 320, height: 230, class: 'plant' });
    const on = id => (id === mark ? 'part on' : 'part');
    const g = (id, ...els) => { const grp = svg('g', { class: on(id) }); grp.append(...els); s.append(grp); };
    s.append(svg('path', { d: 'M160 228 L160 178', class: 'stem' }));
    g('kelch',
      svg('path', { d: 'M150 178 Q120 182 98 160 Q128 158 152 170 Z' }),
      svg('path', { d: 'M170 178 Q200 182 222 160 Q192 158 168 170 Z' }));
    g('krone',
      svg('path', { d: 'M148 170 Q70 160 58 78 Q118 92 152 152 Z' }),
      svg('path', { d: 'M172 170 Q250 160 262 78 Q202 92 168 152 Z' }));
    g('faden',
      svg('path', { d: 'M148 170 L120 96', class: 'line' }),
      svg('path', { d: 'M172 170 L200 96', class: 'line' }));
    g('beutel',
      svg('ellipse', { cx: 118, cy: 88, rx: 8, ry: 12, transform: 'rotate(-20 118 88)' }),
      svg('ellipse', { cx: 202, cy: 88, rx: 8, ry: 12, transform: 'rotate(20 202 88)' }));
    g('knoten', svg('ellipse', { cx: 160, cy: 156, rx: 17, ry: 21 }));
    g('griffel', svg('rect', { x: 156.5, y: 76, width: 7, height: 62, rx: 3 }));
    g('narbe', svg('ellipse', { cx: 160, cy: 72, rx: 14, ry: 7 }));
    return s;
  }

  function bluete(ctx) {
    const id = pick(Object.keys(PARTS));
    return {
      ...Quiz.choice(ctx, {
        prompt: { de: 'Wie heißt der markierte Teil der Blüte?', en: 'What is the marked part of the flower called?' },
        answer: PARTS[id], options: Object.values(PARTS), note: PART_INFO[id], key: `b${id}`,
      }),
      visual: () => flower(id),
    };
  }

  // ---------- Organe und ihre Aufgaben ----------
  const ORGANS = [
    [{ de: 'Wurzel', en: 'root' }, { de: 'verankert die Pflanze und nimmt Wasser und Mineralstoffe auf', en: 'anchors the plant and takes in water and minerals' }],
    [{ de: 'Sprossachse (Stängel)', en: 'stem' }, { de: 'trägt Blätter und Blüten und transportiert Wasser und Stoffe', en: 'holds leaves and flowers and transports water and nutrients' }],
    [{ de: 'Laubblatt', en: 'leaf' }, { de: 'hier findet vor allem die Fotosynthese statt', en: 'this is where most photosynthesis happens' }],
    [{ de: 'Spaltöffnungen', en: 'stomata' }, { de: 'meist an der Blattunterseite; für Gasaustausch und Verdunstung', en: 'mostly on the underside of leaves; for gas exchange and transpiration' }],
    [{ de: 'Blüte', en: 'flower' }, { de: 'dient der Fortpflanzung', en: 'is used for reproduction' }],
    ...Object.keys(PARTS).filter(k => k !== 'faden' && k !== 'griffel').map(k => [PARTS[k], PART_INFO[k]]),
  ];

  const organe = ctx => Math.random() < 0.5
    ? Quiz.pair(ctx, ORGANS, { prompt: { de: 'Welche Aufgabe hat dieser Teil?', en: 'What does this part do?' } })
    : Quiz.pair(ctx, ORGANS, { prompt: { de: 'Welcher Teil der Pflanze ist das?', en: 'Which part of the plant is it?' }, reverse: true, small: true });

  // ---------- Fotosynthese und Keimung ----------
  const CO2 = { de: 'Kohlenstoffdioxid', en: 'carbon dioxide' };
  const H2O = { de: 'Wasser', en: 'water' };
  const SUGAR = { de: 'Traubenzucker', en: 'glucose' };
  const O2 = { de: 'Sauerstoff', en: 'oxygen' };
  const eq = (ctx, gap) => [CO2, H2O, SUGAR, O2].map((x, i) => (i === gap ? '?' : Quiz.L(ctx, x)))
    .reduce((t, x, i) => t + (i === 1 ? ' + ' : i === 2 ? ' → ' : i === 3 ? ' + ' : '') + x, '');

  const FOTO = [
    { prompt: { de: 'Was entsteht bei der Fotosynthese außer Traubenzucker?', en: 'What is produced in photosynthesis besides glucose?' }, gap: 3,
      answer: O2, wrong: [CO2, { de: 'Stickstoff', en: 'nitrogen' }, H2O] },
    { prompt: { de: 'Welcher Stoff fehlt?', en: 'Which substance is missing?' }, gap: 0,
      answer: CO2, wrong: [O2, { de: 'Stickstoff', en: 'nitrogen' }, SUGAR] },
    { prompt: { de: 'Welcher Stoff fehlt?', en: 'Which substance is missing?' }, gap: 1,
      answer: H2O, wrong: [O2, SUGAR, { de: 'Mineralstoffe', en: 'minerals' }] },
    { prompt: { de: 'Was stellt die Pflanze bei der Fotosynthese her?', en: 'What does the plant make in photosynthesis?' }, gap: 2,
      answer: SUGAR, wrong: [{ de: 'Eiweiß', en: 'protein' }, { de: 'Fett', en: 'fat' }, CO2] },
    { prompt: { de: 'Woher kommt die Energie für die Fotosynthese?', en: 'Where does the energy for photosynthesis come from?' },
      answer: { de: 'aus dem Licht', en: 'from light' },
      wrong: [{ de: 'aus der Erde', en: 'from the soil' }, { de: 'aus dem Wasser', en: 'from water' }, { de: 'aus den Mineralstoffen', en: 'from minerals' }] },
    { prompt: { de: 'Wo in der Pflanzenzelle findet die Fotosynthese statt?', en: 'Where in the plant cell does photosynthesis happen?' },
      answer: { de: 'in den Chloroplasten', en: 'in the chloroplasts' },
      wrong: [{ de: 'im Zellkern', en: 'in the nucleus' }, { de: 'in der Vakuole', en: 'in the vacuole' }, { de: 'in der Zellwand', en: 'in the cell wall' }] },
    { prompt: { de: 'Welcher grüne Farbstoff fängt das Licht ein?', en: 'Which green pigment captures the light?' },
      answer: { de: 'Chlorophyll', en: 'chlorophyll' },
      wrong: [{ de: 'Hämoglobin', en: 'haemoglobin' }, { de: 'Melanin', en: 'melanin' }, { de: 'Stärke', en: 'starch' }] },
    { prompt: { de: 'Was braucht ein Samen zum Keimen?', en: 'What does a seed need to germinate?' },
      answer: { de: 'Wasser, Wärme und Sauerstoff', en: 'water, warmth and oxygen' },
      wrong: [{ de: 'nur Erde', en: 'only soil' }, { de: 'Dünger und Zucker', en: 'fertiliser and sugar' }, { de: 'Kälte und Trockenheit', en: 'cold and dryness' }] },
    { prompt: { de: 'Wovon lebt der Keimling, bevor er eigene Blätter hat?', en: 'What does the seedling live on before it has its own leaves?' },
      answer: { de: 'von Nährstoffen, die im Samen gespeichert sind', en: 'on nutrients stored in the seed' },
      wrong: [{ de: 'von Insekten', en: 'on insects' }, { de: 'nur von Luft', en: 'only on air' }, { de: 'von Sauerstoff aus dem Wasser', en: 'on oxygen from water' }] },
  ];

  function fotosynthese(ctx) {
    const i = Math.floor(Math.random() * FOTO.length);
    const f = FOTO[i];
    return Quiz.choice(ctx, {
      prompt: f.prompt, show: f.gap != null ? eq(ctx, f.gap) : null, small: true,
      answer: f.answer, wrong: f.wrong, key: `f${i}`,
    });
  }

  // ---------- Bestäubung und Ausbreitung ----------
  const MEANS = {
    wind: { de: 'Wind', en: 'wind' }, tiere: { de: 'Tiere', en: 'animals' },
    wasser: { de: 'Wasser', en: 'water' }, selbst: { de: 'die Pflanze selbst', en: 'the plant itself' },
  };
  const SPREAD = [
    [{ de: 'Löwenzahn', en: 'dandelion' }, 'wind', { de: 'Schirmchen wie kleine Fallschirme', en: 'little parachutes' }],
    [{ de: 'Ahorn', en: 'maple' }, 'wind', { de: 'geflügelte Früchte drehen sich beim Fallen und sinken langsam', en: 'winged fruits spin as they fall and sink slowly' }],
    [{ de: 'Linde', en: 'lime tree' }, 'wind', { de: 'ein Flügel am Fruchtstand', en: 'a wing on the fruit cluster' }],
    [{ de: 'Klette', en: 'burdock' }, 'tiere', { de: 'Früchte haken sich im Fell fest', en: 'fruits hook onto fur' }],
    [{ de: 'Haselnuss', en: 'hazelnut' }, 'tiere', { de: 'Eichhörnchen verstecken Nüsse und finden viele nicht wieder', en: 'squirrels hide nuts and do not find many of them again' }],
    [{ de: 'Veilchen', en: 'violet' }, 'tiere', { de: 'Ameisen tragen die Samen fort (sie mögen das Anhängsel, das Elaiosom)', en: 'ants carry the seeds away (they like the attached elaiosome)' }],
    [{ de: 'Springkraut', en: 'touch-me-not (balsam)' }, 'selbst', { de: 'die Frucht schleudert die Samen heraus', en: 'the fruit flings its seeds out' }],
    [{ de: 'Kokospalme', en: 'coconut palm' }, 'wasser', { de: 'Kokosnüsse treiben übers Meer und keimen an fremden Stränden', en: 'coconuts drift across the sea and germinate on distant beaches' }],
  ];
  const TERMS = [
    [{ de: 'Bestäubung', en: 'pollination' }, { de: 'Pollen gelangt auf die Narbe', en: 'pollen reaches the stigma' }],
    [{ de: 'Befruchtung', en: 'fertilisation' }, { de: 'ein Pollenschlauch wächst zur Eizelle in der Samenanlage', en: 'a pollen tube grows to the egg cell in the ovule' }],
    [{ de: 'Same', en: 'seed' }, { de: 'entsteht aus der Samenanlage', en: 'develops from the ovule' }],
    [{ de: 'Frucht', en: 'fruit' }, { de: 'entsteht aus dem Fruchtknoten (oft mit weiteren Blütenteilen)', en: 'develops from the ovary (often with other flower parts)' }],
    [{ de: 'Windbestäubung', en: 'wind pollination' }, { de: 'unscheinbare Blüten ohne Nektar, z. B. bei Gräsern', en: 'inconspicuous flowers without nectar, e.g. grasses' }],
    [{ de: 'Insektenbestäubung', en: 'insect pollination' }, { de: 'auffällig gefärbte Blüten locken Insekten an', en: 'brightly coloured flowers attract insects' }],
    [{ de: 'Versteckausbreitung', en: 'caching (hoarding)' }, { de: 'Tiere verstecken Früchte als Vorrat und vergessen manche', en: 'animals hide fruits as a store and forget some' }],
    [{ de: 'Verdauungsausbreitung', en: 'dispersal by digestion' }, { de: 'Tiere fressen Früchte und scheiden die Samen wieder aus', en: 'animals eat fruits and excrete the seeds' }],
  ];

  function ausbreitung(ctx) {
    if (Math.random() < 0.5) {
      const [plant, m, how] = pick(SPREAD);
      return Quiz.choice(ctx, {
        prompt: { de: 'Wer oder was verbreitet die Samen?', en: 'Who or what spreads the seeds?' },
        show: plant, answer: MEANS[m], options: Object.values(MEANS), note: how,
      });
    }
    return Quiz.pair(ctx, TERMS, { prompt: { de: 'Welcher Begriff passt?', en: 'Which term fits?' }, reverse: true, small: true });
  }

  Quiz.register('biologie', 'pflanzen', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'bluete', icon: '🌸', points: 10, next: bluete,
        title: { de: 'Aufbau der Blüte', en: 'Parts of a flower' },
        desc: { de: 'Kelch, Krone, Staubblatt, Narbe, Fruchtknoten …', en: 'Sepal, petal, stamen, stigma, ovary …' } },
      { id: 'organe', icon: '🌿', points: 10, next: organe,
        title: { de: 'Pflanzenorgane', en: 'Plant organs' },
        desc: { de: 'Wurzel, Sprossachse, Blatt – was tun sie?', en: 'Root, stem, leaf – what do they do?' } },
      { id: 'fotosynthese', icon: '☀️', points: 15, next: fotosynthese,
        title: { de: 'Fotosynthese & Keimung', en: 'Photosynthesis & germination' },
        desc: { de: 'Kohlenstoffdioxid + Wasser → Traubenzucker + Sauerstoff', en: 'carbon dioxide + water → glucose + oxygen' } },
      { id: 'ausbreitung', icon: '🌬️', points: 15, next: ausbreitung,
        title: { de: 'Bestäubung & Ausbreitung', en: 'Pollination & dispersal' },
        desc: { de: 'Wie kommen Samen an neue Orte?', en: 'How do seeds get to new places?' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
