// Biologie › Atmung, Blut & Bewegung (Kernlehrplan NRW G9, Inhaltsfeld 2; Beispiel-Lehrplan UV 6.1 und 6.2).
// Aussagen abgeglichen mit Wikipedia (Atemwege, Lunge, Zwerchfell, Erythrozyt, Leukozyt, Thrombozyt, Blutplasma,
// Herz, Arterie, Gelenk (Anatomie), Kugelgelenk, Scharniergelenk, Sattelgelenk, Unterarm, Unterschenkel,
// Oberschenkelknochen, Wirbelsäule, Band (Anatomie), Muskel, Kohlenstoffmonoxid, Tabakrauchen; Dezember 2026).
(() => {
  const { pick } = UI;

  // ---------- Atmung ----------
  const AIRWAY = [
    { de: 'Nase', en: 'nose' }, { de: 'Rachen', en: 'throat (pharynx)' }, { de: 'Kehlkopf', en: 'larynx' },
    { de: 'Luftröhre', en: 'windpipe (trachea)' }, { de: 'Bronchien', en: 'bronchi' }, { de: 'Lungenbläschen', en: 'alveoli' },
  ];
  const BREATH = [
    { prompt: { de: 'Wo findet der Gasaustausch in der Lunge statt?', en: 'Where does gas exchange take place in the lungs?' },
      answer: { de: 'in den Lungenbläschen', en: 'in the alveoli' },
      wrong: [{ de: 'in der Luftröhre', en: 'in the windpipe' }, { de: 'im Kehlkopf', en: 'in the larynx' }, { de: 'in der Nase', en: 'in the nose' }] },
    { prompt: { de: 'Welches Gas gelangt in den Lungenbläschen ins Blut?', en: 'Which gas passes into the blood in the alveoli?' },
      answer: { de: 'Sauerstoff', en: 'oxygen' }, wrong: [{ de: 'Kohlenstoffdioxid', en: 'carbon dioxide' }, { de: 'Stickstoff', en: 'nitrogen' }, { de: 'Wasserstoff', en: 'hydrogen' }] },
    { prompt: { de: 'Welches Gas wird beim Ausatmen aus dem Blut abgegeben?', en: 'Which gas leaves the blood when you breathe out?' },
      answer: { de: 'Kohlenstoffdioxid', en: 'carbon dioxide' }, wrong: [{ de: 'Sauerstoff', en: 'oxygen' }, { de: 'Stickstoff', en: 'nitrogen' }, { de: 'Wasserstoff', en: 'hydrogen' }] },
    { prompt: { de: 'Was macht das Zwerchfell beim Einatmen?', en: 'What does the diaphragm do when you breathe in?' },
      answer: { de: 'es zieht sich zusammen und flacht ab', en: 'it contracts and flattens' },
      wrong: [{ de: 'es entspannt sich und wölbt sich nach oben', en: 'it relaxes and domes upwards' }, { de: 'es bleibt ganz still', en: 'it stays completely still' }, { de: 'es schließt die Luftröhre', en: 'it closes the windpipe' }] },
    { prompt: { de: 'Warum ist Kohlenstoffmonoxid aus Tabakrauch gefährlich?', en: 'Why is carbon monoxide from tobacco smoke dangerous?' },
      answer: { de: 'es bindet stärker an den roten Blutfarbstoff (Hämoglobin) als Sauerstoff und behindert den Sauerstofftransport', en: 'it binds to haemoglobin more strongly than oxygen and blocks oxygen transport' },
      wrong: [{ de: 'es macht die Zähne weiß', en: 'it makes teeth white' }, { de: 'es kühlt die Lunge', en: 'it cools the lungs' }, { de: 'es ist ein Nährstoff', en: 'it is a nutrient' }] },
    { prompt: { de: 'Welcher Stoff im Tabak ist mitverantwortlich dafür, dass Rauchen abhängig macht?', en: 'Which substance in tobacco is partly responsible for smoking being addictive?' },
      answer: { de: 'Nikotin', en: 'nicotine' }, wrong: [{ de: 'Sauerstoff', en: 'oxygen' }, { de: 'Wasser', en: 'water' }, { de: 'Traubenzucker', en: 'glucose' }] },
  ];

  function atmung(ctx) {
    if (Math.random() < 0.4) {
      const i = Math.floor(Math.random() * (AIRWAY.length - 1));
      return Quiz.choice(ctx, {
        prompt: { de: 'Wohin strömt die eingeatmete Luft als Nächstes?', en: 'Where does the air go next when you breathe in?' },
        show: AIRWAY[i], answer: AIRWAY[i + 1], wrong: AIRWAY.filter((_, k) => k !== i && k !== i + 1), key: `a${i}`,
      });
    }
    const i = Math.floor(Math.random() * BREATH.length);
    return Quiz.choice(ctx, { ...BREATH[i], key: `b${i}` });
  }

  // ---------- Blut und Herz ----------
  const BLOOD = [
    [{ de: 'rote Blutkörperchen', en: 'red blood cells' }, { de: 'transportieren Sauerstoff', en: 'carry oxygen' }],
    [{ de: 'weiße Blutkörperchen', en: 'white blood cells' }, { de: 'wehren Krankheitserreger ab', en: 'fight germs' }],
    [{ de: 'Blutplättchen', en: 'platelets' }, { de: 'sorgen für die Blutgerinnung (Wundverschluss)', en: 'make blood clot (close wounds)' }],
    [{ de: 'Blutplasma', en: 'blood plasma' }, { de: 'der flüssige Teil des Blutes, zu etwa 90 % Wasser', en: 'the liquid part of blood, about 90 % water' }],
  ];
  const HEART = [
    { prompt: { de: 'Wie ist das Herz aufgebaut?', en: 'How is the heart built?' },
      answer: { de: 'zwei Vorhöfe und zwei Kammern', en: 'two atria and two ventricles' },
      wrong: [{ de: 'eine Kammer', en: 'one chamber' }, { de: 'drei Vorhöfe und eine Kammer', en: 'three atria and one ventricle' }, { de: 'vier Vorhöfe', en: 'four atria' }] },
    { prompt: { de: 'Wohin pumpt die rechte Herzhälfte das Blut?', en: 'Where does the right side of the heart pump blood?' },
      answer: { de: 'zur Lunge (Lungenkreislauf)', en: 'to the lungs (pulmonary circulation)' },
      wrong: [{ de: 'in den ganzen Körper (Körperkreislauf)', en: 'around the whole body (systemic circulation)' }, { de: 'in den Magen', en: 'to the stomach' }, { de: 'nur ins Gehirn', en: 'only to the brain' }] },
    { prompt: { de: 'Wohin pumpt die linke Herzhälfte das Blut?', en: 'Where does the left side of the heart pump blood?' },
      answer: { de: 'in den ganzen Körper (Körperkreislauf)', en: 'around the whole body (systemic circulation)' },
      wrong: [{ de: 'zur Lunge (Lungenkreislauf)', en: 'to the lungs (pulmonary circulation)' }, { de: 'in den Magen', en: 'to the stomach' }, { de: 'nur in die Beine', en: 'only to the legs' }] },
    { prompt: { de: 'Welche Blutgefäße führen das Blut vom Herzen weg?', en: 'Which blood vessels carry blood away from the heart?' },
      answer: { de: 'Arterien', en: 'arteries' }, wrong: [{ de: 'Venen', en: 'veins' }, { de: 'Bronchien', en: 'bronchi' }, { de: 'Sehnen', en: 'tendons' }] },
    { prompt: { de: 'Welche Blutgefäße führen das Blut zum Herzen zurück?', en: 'Which blood vessels carry blood back to the heart?' },
      answer: { de: 'Venen', en: 'veins' }, wrong: [{ de: 'Arterien', en: 'arteries' }, { de: 'Bronchien', en: 'bronchi' }, { de: 'Bänder', en: 'ligaments' }] },
    { prompt: { de: 'Wozu hat das Herz Herzklappen?', en: 'What are the heart valves for?' },
      answer: { de: 'sie verhindern, dass Blut zurückfließt', en: 'they stop blood flowing backwards' },
      wrong: [{ de: 'sie bilden neues Blut', en: 'they make new blood' }, { de: 'sie filtern Sauerstoff', en: 'they filter oxygen' }, { de: 'sie wärmen das Blut', en: 'they warm the blood' }] },
  ];

  function blut(ctx) {
    if (Math.random() < 0.45) return Quiz.pair(ctx, BLOOD, { prompt: { de: 'Welcher Teil des Blutes ist das?', en: 'Which part of the blood is it?' }, reverse: true, small: true });
    const i = Math.floor(Math.random() * HEART.length);
    return Quiz.choice(ctx, { ...HEART[i], key: `h${i}` });
  }

  // ---------- Skelett, Gelenke, Muskeln ----------
  const JOINT = { kugel: { de: 'Kugelgelenk', en: 'ball-and-socket joint' }, scharnier: { de: 'Scharniergelenk', en: 'hinge joint' }, sattel: { de: 'Sattelgelenk', en: 'saddle joint' } };
  const JOINTS = [
    [{ de: 'Schultergelenk', en: 'shoulder joint' }, 'kugel'], [{ de: 'Hüftgelenk', en: 'hip joint' }, 'kugel'],
    [{ de: 'Ellenbogen (Oberarm – Elle)', en: 'elbow (upper arm – ulna)' }, 'scharnier'],
    [{ de: 'Fingermittel- und Fingerendgelenke', en: 'middle and end finger joints' }, 'scharnier'],
    [{ de: 'Daumenwurzelgelenk', en: 'base joint of the thumb' }, 'sattel'],
  ];
  const BODY = [
    { prompt: { de: 'Was verbindet Muskeln mit Knochen?', en: 'What connects muscles to bones?' },
      answer: { de: 'Sehnen', en: 'tendons' }, wrong: [{ de: 'Bänder', en: 'ligaments' }, { de: 'Venen', en: 'veins' }, { de: 'Nerven', en: 'nerves' }] },
    { prompt: { de: 'Was verbindet Knochen mit Knochen?', en: 'What connects bones to bones?' },
      answer: { de: 'Bänder', en: 'ligaments' }, wrong: [{ de: 'Sehnen', en: 'tendons' }, { de: 'Arterien', en: 'arteries' }, { de: 'Nerven', en: 'nerves' }] },
    { prompt: { de: 'Bizeps und Trizeps arbeiten als Gegenspieler. Wie heißt dieses Prinzip?', en: 'Biceps and triceps work against each other. What is this principle called?' },
      answer: { de: 'Gegenspielerprinzip', en: 'antagonistic pair' }, wrong: [{ de: 'Oberflächenvergrößerung', en: 'surface enlargement' }, { de: 'Fotosynthese', en: 'photosynthesis' }, { de: 'Kreislauf', en: 'circulation' }] },
    { prompt: { de: 'Welcher ist der längste Knochen des Menschen?', en: 'Which is the longest bone in the human body?' },
      answer: { de: 'Oberschenkelknochen', en: 'thigh bone (femur)' }, wrong: [{ de: 'Schienbein', en: 'shin bone' }, { de: 'Oberarmknochen', en: 'upper arm bone' }, { de: 'Elle', en: 'ulna' }] },
    { prompt: { de: 'Welche Form hat die Wirbelsäule?', en: 'What shape is the spine?' },
      answer: { de: 'doppelt S-förmig – sie dämpft Stöße wie eine Feder', en: 'a double S – it absorbs shocks like a spring' },
      wrong: [{ de: 'ganz gerade', en: 'completely straight' }, { de: 'wie ein C', en: 'like a C' }, { de: 'wie ein Kreis', en: 'like a circle' }] },
    { prompt: { de: 'Welche zwei Knochen bilden den Unterarm?', en: 'Which two bones form the forearm?' },
      answer: { de: 'Elle und Speiche', en: 'ulna and radius' }, wrong: [{ de: 'Schienbein und Wadenbein', en: 'tibia and fibula' }, { de: 'Schädel und Kiefer', en: 'skull and jaw' }, { de: 'Rippen und Brustbein', en: 'ribs and breastbone' }] },
    { prompt: { de: 'Welche zwei Knochen bilden den Unterschenkel?', en: 'Which two bones form the lower leg?' },
      answer: { de: 'Schienbein und Wadenbein', en: 'tibia and fibula' }, wrong: [{ de: 'Elle und Speiche', en: 'ulna and radius' }, { de: 'Schädel und Kiefer', en: 'skull and jaw' }, { de: 'Rippen und Brustbein', en: 'ribs and breastbone' }] },
    { prompt: { de: 'Was für ein Gelenk ist das Kniegelenk?', en: 'What kind of joint is the knee?' },
      answer: { de: 'ein Dreh-Scharniergelenk', en: 'a pivot-hinge joint' }, wrong: [{ de: 'ein Kugelgelenk', en: 'a ball-and-socket joint' }, { de: 'ein Sattelgelenk', en: 'a saddle joint' }, { de: 'gar kein Gelenk', en: 'not a joint at all' }] },
  ];

  function bewegung(ctx) {
    if (Math.random() < 0.4) {
      const [joint, type] = pick(JOINTS);
      return Quiz.choice(ctx, {
        prompt: { de: 'Welche Art von Gelenk ist das?', en: 'What type of joint is it?' },
        show: joint, answer: JOINT[type], options: Object.values(JOINT),
      });
    }
    const i = Math.floor(Math.random() * BODY.length);
    return Quiz.choice(ctx, { ...BODY[i], key: `k${i}` });
  }

  Quiz.register('biologie', 'koerper', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'atmung', icon: '🫁', points: 15, next: atmung,
        title: { de: 'Atmung', en: 'Breathing' },
        desc: { de: 'Atemweg, Lungenbläschen, Zwerchfell, Rauchen', en: 'Airways, alveoli, diaphragm, smoking' } },
      { id: 'blut', icon: '🩸', points: 15, next: blut,
        title: { de: 'Blut & Herz', en: 'Blood & heart' },
        desc: { de: 'Blutbestandteile, Herz, Arterien und Venen', en: 'Blood components, heart, arteries and veins' } },
      { id: 'bewegung', icon: '💪', points: 15, next: bewegung,
        title: { de: 'Skelett & Muskeln', en: 'Skeleton & muscles' },
        desc: { de: 'Gelenke, Knochen, Sehnen, Gegenspieler', en: 'Joints, bones, tendons, antagonists' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
