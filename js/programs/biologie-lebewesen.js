// Biologie › Lebewesen & Zelle (Kernlehrplan NRW G9, Inhaltsfeld 1: Merkmale von Lebewesen, Zelle;
// Beispiel-Lehrplan UV 5.1). Aussagen abgeglichen mit Wikipedia (Lebewesen, Zelle (Biologie), Zellwand,
// Organ (Biologie), Lichtmikroskop; Dezember 2026).
(() => {
  const { pick, rand } = UI;

  // ---------- Kennzeichen des Lebendigen ----------
  const SIGNS = [
    { de: 'Stoffwechsel', en: 'metabolism' }, { de: 'Fortpflanzung', en: 'reproduction' },
    { de: 'Reizbarkeit', en: 'responding to stimuli' }, { de: 'Wachstum', en: 'growth' },
    { de: 'Aufbau aus Zellen', en: 'being made of cells' },
  ];
  const NOT_SIGNS = [
    { de: 'eine bestimmte Farbe', en: 'a certain colour' }, { de: 'ein hohes Gewicht', en: 'being heavy' },
    { de: 'eine harte Oberfläche', en: 'a hard surface' }, { de: 'sprechen können', en: 'being able to talk' },
    { de: 'Wärme abgeben wie ein Ofen', en: 'giving off heat like an oven' },
  ];
  const ALIVE = [
    [{ de: 'Moos', en: 'moss' }, true], [{ de: 'Pilz', en: 'mushroom' }, true], [{ de: 'Bakterium', en: 'bacterium' }, true],
    [{ de: 'Regenwurm', en: 'earthworm' }, true], [{ de: 'Eiche', en: 'oak tree' }, true],
    [{ de: 'Stein', en: 'stone' }, false], [{ de: 'Wolke', en: 'cloud' }, false], [{ de: 'Roboter', en: 'robot' }, false],
    [{ de: 'Auto', en: 'car' }, false],
  ];

  function kennzeichen(ctx) {
    if (Math.random() < 0.6) {
      return Quiz.choice(ctx, {
        prompt: { de: 'Welches ist ein Kennzeichen aller Lebewesen?', en: 'Which is a feature of all living things?' },
        answer: pick(SIGNS), wrong: NOT_SIGNS,
      });
    }
    const [thing, alive] = pick(ALIVE);
    const yes = { de: 'Lebewesen', en: 'living thing' }, no = { de: 'kein Lebewesen', en: 'not a living thing' };
    return Quiz.choice(ctx, {
      prompt: { de: 'Ist das ein Lebewesen?', en: 'Is it a living thing?' }, show: thing,
      answer: alive ? yes : no, options: [yes, no],
      note: alive ? { de: 'besteht aus Zellen, hat Stoffwechsel, wächst und pflanzt sich fort', en: 'is made of cells, has a metabolism, grows and reproduces' }
        : { de: 'kein Stoffwechsel, keine Fortpflanzung, keine Zellen', en: 'no metabolism, no reproduction, no cells' },
    });
  }

  // ---------- Tier- und Pflanzenzelle ----------
  const BOTH = { de: 'Tier- und Pflanzenzelle', en: 'animal and plant cells' };
  const PLANT = { de: 'nur Pflanzenzelle', en: 'plant cells only' };
  const CELL = [
    [{ de: 'Zellkern', en: 'nucleus' }, BOTH, { de: 'enthält die Erbinformation und steuert die Zelle', en: 'contains the genetic information and controls the cell' }],
    [{ de: 'Zellmembran', en: 'cell membrane' }, BOTH, { de: 'grenzt die Zelle ab und regelt den Stoffaustausch', en: 'surrounds the cell and controls what goes in and out' }],
    [{ de: 'Zellplasma', en: 'cytoplasm' }, BOTH, { de: 'füllt die Zelle aus', en: 'fills the cell' }],
    [{ de: 'Zellwand', en: 'cell wall' }, PLANT, { de: 'gibt der Zelle Form und Festigkeit', en: 'gives the cell shape and strength' }],
    [{ de: 'Chloroplasten', en: 'chloroplasts' }, PLANT, { de: 'hier findet die Fotosynthese statt', en: 'where photosynthesis happens' }],
    [{ de: 'große Vakuole', en: 'large vacuole' }, PLANT, { de: 'kann den größten Teil der Pflanzenzelle ausfüllen', en: 'can fill most of a plant cell' }],
  ];

  function zelle(ctx) {
    if (Math.random() < 0.5) {
      const [part, where, what] = pick(CELL);
      return Quiz.choice(ctx, {
        prompt: { de: 'Wo kommt dieser Zellbestandteil vor?', en: 'Where is this part of the cell found?' },
        show: part, answer: where, options: [BOTH, PLANT], note: what, key: `w${Quiz.L(ctx, part)}`,
      });
    }
    return Quiz.pair(ctx, CELL.map(([p, , w]) => [p, w]), {
      prompt: { de: 'Welcher Zellbestandteil ist das?', en: 'Which part of the cell is it?' }, reverse: true, small: true,
    });
  }

  // ---------- Mikroskop ----------
  const OCULARS = [5, 10, 15];
  const OBJECTIVES = [4, 10, 40, 100];
  const PARTS = [
    [{ de: 'Okular', en: 'eyepiece' }, { de: 'hier schaut man hinein; es vergrößert das Bild noch einmal', en: 'you look into it; it magnifies the image again' }],
    [{ de: 'Objektiv', en: 'objective lens' }, { de: 'die Linse direkt über dem Präparat', en: 'the lens right above the specimen' }],
    [{ de: 'Objektivrevolver', en: 'nosepiece (turret)' }, { de: 'hält mehrere Objektive; durch Drehen wechselt man sie', en: 'holds several objectives; turn it to change them' }],
    [{ de: 'Objekttisch', en: 'stage' }, { de: 'darauf liegt das Präparat', en: 'the specimen lies on it' }],
    [{ de: 'Blende', en: 'diaphragm' }, { de: 'regelt, wie viel Licht durch das Präparat fällt', en: 'controls how much light passes through the specimen' }],
  ];

  function mikroskop(ctx) {
    if (Math.random() < 0.6) {
      const ok = pick(OCULARS), ob = pick(OBJECTIVES);
      return {
        prompt: Quiz.L(ctx, { de: `Okular ${ok}×, Objektiv ${ob}× – wie stark ist die Gesamtvergrößerung?`, en: `Eyepiece ${ok}×, objective ${ob}× – what is the total magnification?` }),
        answer: ok * ob, answerLabel: `${ok * ob}×`, key: `m${ok}x${ob}`,
        review: `${ok}× · ${ob}× = ${ok * ob}×`,
      };
    }
    return Quiz.pair(ctx, PARTS, { prompt: { de: 'Welcher Teil des Mikroskops ist das?', en: 'Which part of the microscope is it?' }, reverse: true, small: true });
  }

  // ---------- Zelle – Gewebe – Organ – Organismus ----------
  const LEVELS = [
    { de: 'Zelle', en: 'cell' }, { de: 'Gewebe', en: 'tissue' }, { de: 'Organ', en: 'organ' }, { de: 'Organismus', en: 'organism' },
  ];
  const EXAMPLES = [
    [{ de: 'eine Muskelzelle', en: 'a muscle cell' }, 0], [{ de: 'eine Blattzelle', en: 'a leaf cell' }, 0],
    [{ de: 'Muskelgewebe', en: 'muscle tissue' }, 1], [{ de: 'viele gleichartige Zellen zusammen', en: 'many similar cells together' }, 1],
    [{ de: 'das Herz', en: 'the heart' }, 2], [{ de: 'ein Laubblatt', en: 'a leaf' }, 2], [{ de: 'der Magen', en: 'the stomach' }, 2],
    [{ de: 'ein Mensch', en: 'a human' }, 3], [{ de: 'eine Sonnenblume', en: 'a sunflower' }, 3],
  ];

  function ebenen(ctx) {
    if (Math.random() < 0.35) {
      const i = rand(0, 2);
      return Quiz.choice(ctx, {
        prompt: { de: 'Was ist die nächstgrößere Ebene?', en: 'What is the next bigger level?' },
        show: LEVELS[i], answer: LEVELS[i + 1], options: LEVELS, key: `l${i}`,
      });
    }
    const [ex, lvl] = pick(EXAMPLES);
    return Quiz.choice(ctx, {
      prompt: { de: 'Auf welcher Ebene liegt das?', en: 'Which level is it?' }, show: ex,
      answer: LEVELS[lvl], options: LEVELS,
    });
  }

  Quiz.register('biologie', 'lebewesen', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'kennzeichen', icon: '🌱', points: 10, next: kennzeichen,
        title: { de: 'Kennzeichen des Lebendigen', en: 'Signs of life' },
        desc: { de: 'Was haben alle Lebewesen gemeinsam?', en: 'What do all living things have in common?' } },
      { id: 'zelle', icon: '🟢', points: 15, next: zelle,
        title: { de: 'Tier- und Pflanzenzelle', en: 'Animal and plant cells' },
        desc: { de: 'Zellkern, Zellwand, Chloroplasten …', en: 'Nucleus, cell wall, chloroplasts …' } },
      { id: 'mikroskop', icon: '🔬', points: 15, speedMs: 12000, next: mikroskop,
        title: { de: 'Mikroskop', en: 'Microscope' },
        desc: { de: 'Teile und Gesamtvergrößerung', en: 'Parts and total magnification' } },
      { id: 'ebenen', icon: '🧩', points: 10, next: ebenen,
        title: { de: 'Zelle – Gewebe – Organ', en: 'Cell – tissue – organ' },
        desc: { de: 'Die Ebenen eines Lebewesens', en: 'The levels of a living thing' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
