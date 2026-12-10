// Biologie › Ernährung & Verdauung (Kernlehrplan NRW G9, Inhaltsfeld 2; Beispiel-Lehrplan UV 5.6).
// Aussagen abgeglichen mit Wikipedia (Nährstoff, Kohlenhydrate, Fette, Protein, Lugolsche Lösung, Glucose,
// Verdauungstrakt, Darmzotte, Magensäure; Dezember 2026).
(() => {
  const { pick } = UI;

  // ---------- Nährstoffe ----------
  const KH = { de: 'Kohlenhydrate', en: 'carbohydrates' };
  const FETT = { de: 'Fette', en: 'fats' };
  const EIW = { de: 'Eiweiße (Proteine)', en: 'proteins' };
  const VIT = { de: 'Vitamine', en: 'vitamins' };
  const NUTRI = [
    { prompt: { de: 'Welcher Nährstoff liefert pro Gramm am meisten Energie?', en: 'Which nutrient provides the most energy per gram?' },
      answer: FETT, wrong: [KH, EIW, VIT], note: { de: 'etwa 37 kJ (9 kcal) pro Gramm', en: 'about 37 kJ (9 kcal) per gram' } },
    { prompt: { de: 'Welche Nährstoffe dienen vor allem der schnellen Energieversorgung?', en: 'Which nutrients mainly provide quick energy?' },
      answer: KH, wrong: [FETT, EIW, VIT] },
    { prompt: { de: 'Wie viel Energie liefert ein Gramm Fett ungefähr?', en: 'About how much energy does one gram of fat provide?' },
      answer: '37 kJ (9 kcal)', wrong: ['17 kJ (4 kcal)', '3 kJ (1 kcal)', '100 kJ (24 kcal)'] },
    { prompt: { de: 'Wie viel Energie liefert ein Gramm Kohlenhydrate ungefähr?', en: 'About how much energy does one gram of carbohydrates provide?' },
      answer: '17 kJ (4 kcal)', wrong: ['37 kJ (9 kcal)', '3 kJ (1 kcal)', '100 kJ (24 kcal)'] },
    { prompt: { de: 'Fett liefert pro Gramm etwa … so viel Energie wie Kohlenhydrate.', en: 'Per gram, fat provides about … as much energy as carbohydrates.' },
      answer: { de: 'doppelt', en: 'twice' }, wrong: [{ de: 'halb', en: 'half' }, { de: 'genauso', en: 'exactly' }, { de: 'zehnmal', en: 'ten times' }] },
    { prompt: { de: 'Welche Nährstoffe sind Bausteine des Körpers und haben viele weitere Aufgaben?', en: 'Which nutrients are building blocks of the body and have many other jobs?' },
      answer: EIW, wrong: [KH, FETT, { de: 'Ballaststoffe', en: 'dietary fibre' }] },
    { prompt: { de: 'Wie heißt Traubenzucker in der Fachsprache?', en: 'What is the scientific name for grape sugar?' },
      answer: { de: 'Glucose', en: 'glucose' }, wrong: [{ de: 'Stärke', en: 'starch' }, { de: 'Fett', en: 'fat' }, { de: 'Eiweiß', en: 'protein' }] },
  ];
  const naehrstoffe = ctx => { const i = Math.floor(Math.random() * NUTRI.length); return Quiz.choice(ctx, { ...NUTRI[i], key: `n${i}` }); };

  // ---------- Nachweise ----------
  const TESTS = [
    { prompt: { de: 'Iod-Kaliumiodid-Lösung (Lugolsche Lösung) färbt sich bei … blauviolett bis schwarz.', en: 'Iodine solution (Lugol’s solution) turns blue-violet to black with …' },
      answer: { de: 'Stärke', en: 'starch' }, wrong: [{ de: 'Fett', en: 'fat' }, { de: 'Wasser', en: 'water' }, { de: 'Kochsalz', en: 'table salt' }] },
    { prompt: { de: 'Welche Farbe zeigt Iod-Kaliumiodid-Lösung, wenn Stärke da ist?', en: 'What colour does iodine solution show when starch is present?' },
      answer: { de: 'blauviolett bis schwarz', en: 'blue-violet to black' },
      wrong: [{ de: 'leuchtend grün', en: 'bright green' }, { de: 'weiß', en: 'white' }, { de: 'gelb wie vorher', en: 'yellow as before' }] },
    { prompt: { de: 'Womit kann man Traubenzucker (Glucose) einfach nachweisen?', en: 'How can you easily test for glucose?' },
      answer: { de: 'mit einem Glucose-Teststreifen (er verfärbt sich)', en: 'with a glucose test strip (it changes colour)' },
      wrong: [{ de: 'mit einem Thermometer', en: 'with a thermometer' }, { de: 'mit einem Magneten', en: 'with a magnet' }, { de: 'durch Wiegen', en: 'by weighing' }] },
    { prompt: { de: 'In welchem Lebensmittel steckt viel Stärke?', en: 'Which food contains a lot of starch?' },
      answer: { de: 'Kartoffel', en: 'potato' }, wrong: [{ de: 'Speiseöl', en: 'cooking oil' }, { de: 'Mineralwasser', en: 'mineral water' }, { de: 'Kochsalz', en: 'table salt' }] },
  ];
  const nachweise = ctx => { const i = Math.floor(Math.random() * TESTS.length); return Quiz.choice(ctx, { ...TESTS[i], key: `t${i}` }); };

  // ---------- Weg der Nahrung ----------
  const WAY = [
    { de: 'Mund', en: 'mouth' }, { de: 'Speiseröhre', en: 'oesophagus' }, { de: 'Magen', en: 'stomach' },
    { de: 'Dünndarm', en: 'small intestine' }, { de: 'Dickdarm', en: 'large intestine' }, { de: 'Enddarm und After', en: 'rectum and anus' },
  ];
  function weg(ctx) {
    const i = Math.floor(Math.random() * (WAY.length - 1));
    const before = Math.random() < 0.3 && i > 0;
    const idx = before ? i : i;
    return before
      ? Quiz.choice(ctx, { prompt: { de: 'Wo war die Nahrung direkt davor?', en: 'Where was the food just before?' },
        show: WAY[idx], answer: WAY[idx - 1], wrong: WAY.filter((_, k) => k !== idx && k !== idx - 1), key: `v${idx}` })
      : Quiz.choice(ctx, { prompt: { de: 'Wohin kommt die Nahrung als Nächstes?', en: 'Where does the food go next?' },
        show: WAY[idx], answer: WAY[idx + 1], wrong: WAY.filter((_, k) => k !== idx && k !== idx + 1), key: `w${idx}` });
  }

  // ---------- Was passiert wo? ----------
  const ORGANS = [
    [{ de: 'Magen', en: 'stomach' }, { de: 'Magensäure (Salzsäure) tötet Keime ab; die Verdauung der Eiweiße beginnt', en: 'stomach acid (hydrochloric acid) kills germs; protein digestion begins' }],
    [{ de: 'Dünndarm', en: 'small intestine' }, { de: 'Darmzotten vergrößern die Oberfläche; Nährstoffe gelangen ins Blut', en: 'villi enlarge the surface; nutrients pass into the blood' }],
    [{ de: 'Dickdarm', en: 'large intestine' }, { de: 'dem Nahrungsbrei wird Wasser entzogen', en: 'water is taken out of the food mush' }],
    [{ de: 'Leber', en: 'liver' }, { de: 'bildet den Gallensaft, der in den Dünndarm fließt', en: 'makes bile, which flows into the small intestine' }],
    [{ de: 'Bauchspeicheldrüse', en: 'pancreas' }, { de: 'gibt Verdauungssäfte in den Zwölffingerdarm ab', en: 'releases digestive juices into the duodenum' }],
    [{ de: 'Speiseröhre', en: 'oesophagus' }, { de: 'verbindet Rachen und Magen', en: 'connects the throat and the stomach' }],
  ];
  const organe = ctx => Quiz.pair(ctx, ORGANS, { prompt: { de: 'Welches Organ ist gemeint?', en: 'Which organ is meant?' }, reverse: true, small: true });

  Quiz.register('biologie', 'ernaehrung', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'naehrstoffe', icon: '🍞', points: 10, next: naehrstoffe,
        title: { de: 'Nährstoffe', en: 'Nutrients' },
        desc: { de: 'Kohlenhydrate, Fette, Eiweiße und ihre Energie', en: 'Carbohydrates, fats, proteins and their energy' } },
      { id: 'nachweise', icon: '🧪', points: 15, next: nachweise,
        title: { de: 'Nährstoffnachweise', en: 'Food tests' },
        desc: { de: 'Stärke mit Iod, Traubenzucker mit Teststreifen', en: 'Starch with iodine, glucose with test strips' } },
      { id: 'weg', icon: '➡️', points: 10, next: weg,
        title: { de: 'Weg der Nahrung', en: 'The path of food' },
        desc: { de: 'Mund – Speiseröhre – Magen – Darm', en: 'Mouth – oesophagus – stomach – intestines' } },
      { id: 'organe', icon: '🥣', points: 15, next: organe,
        title: { de: 'Verdauungsorgane', en: 'Digestive organs' },
        desc: { de: 'Was passiert in Magen, Darm, Leber …?', en: 'What happens in the stomach, intestines, liver …?' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
