// Religion › Judentum, Christentum, Islam (Kernlehrplan NRW G9 kath. IF 6, ev. IF 6: Synagoge, Kirche und Moschee
// vergleichen; Rituale; gemeinsame Berufung auf Abraham). Aussagen abgeglichen mit Wikipedia (Synagoge, Kippa,
// Davidstern, Menora, Rabbiner, Tanach, Misrach, Jüdische Speisegesetze, Brit Mila, Bar Mitzwa, Moschee, Minarett,
// Mihrab, Minbar, Muezzin, Imam, Koran, Mohammed, Halāl, Islam, Haddsch, Zakat, Islamisches Opferfest, Halbmond,
// Taufbecken, Kanzel, Ambo, Tabernakel, Fisch (Christentum); Dezember 2026). Neutral formuliert, Glaubensaussagen
// werden als solche gekennzeichnet („nach muslimischem Glauben“).
(() => {
  const { pick } = UI;
  const REL = { j: { de: 'Judentum', en: 'Judaism' }, c: { de: 'Christentum', en: 'Christianity' }, i: { de: 'Islam', en: 'Islam' } };
  const HOUSE = { j: { de: 'Synagoge', en: 'synagogue' }, c: { de: 'Kirche', en: 'church' }, i: { de: 'Moschee', en: 'mosque' } };

  // ---------- Gotteshäuser ----------
  const ITEMS = [
    ['j', { de: 'Toraschrein', en: 'Torah ark' }, { de: 'hier werden die Torarollen aufbewahrt', en: 'where the Torah scrolls are kept' }],
    ['j', { de: 'Bima', en: 'bimah' }, { de: 'Lesepult, von dem aus aus der Tora gelesen wird', en: 'reading desk from which the Torah is read' }],
    ['j', { de: 'Ner Tamid', en: 'Ner Tamid' }, { de: 'das „Ewige Licht“ vor dem Toraschrein', en: 'the “eternal light” in front of the Torah ark' }],
    ['i', { de: 'Minarett', en: 'minaret' }, { de: 'Turm, von dem der Muezzin zum Gebet ruft', en: 'tower from which the muezzin calls to prayer' }],
    ['i', { de: 'Mihrab', en: 'mihrab' }, { de: 'Gebetsnische, die die Gebetsrichtung nach Mekka anzeigt', en: 'prayer niche that shows the direction of Mecca' }],
    ['i', { de: 'Minbar', en: 'minbar' }, { de: 'Kanzel für die Predigt beim Freitagsgebet', en: 'pulpit for the sermon at Friday prayers' }],
    ['i', { de: 'Waschgelegenheit', en: 'washing area' }, { de: 'für die rituelle Waschung vor dem Gebet', en: 'for ritual washing before prayer' }],
    ['c', { de: 'Taufbecken (Taufstein)', en: 'font' }, { de: 'hier wird getauft', en: 'where baptisms take place' }],
    ['c', { de: 'Ambo', en: 'ambo (lectern)' }, { de: 'Pult, an dem die biblischen Lesungen vorgetragen werden', en: 'lectern from which the Bible readings are read' }],
    ['c', { de: 'Altar', en: 'altar' }, { de: 'Tisch, an dem Abendmahl bzw. Eucharistie gefeiert wird', en: 'table where Communion / the Eucharist is celebrated' }],
  ];

  function gotteshaus(ctx) {
    const [rel, name, what] = pick(ITEMS);
    if (Math.random() < 0.55) {
      return Quiz.choice(ctx, {
        prompt: { de: 'In welchem Gotteshaus findet man das?', en: 'In which place of worship do you find this?' },
        show: name, answer: HOUSE[rel], options: Object.values(HOUSE), note: what, key: `h${Quiz.L(ctx, name)}`,
      });
    }
    return Quiz.pair(ctx, ITEMS.map(([, n, w]) => [n, w]), { prompt: { de: 'Was ist das?', en: 'What is it?' }, reverse: true, small: true });
  }

  // ---------- Schriften, Menschen, Gebet ----------
  const FACTS = [
    [{ de: 'Tanach', en: 'Tanakh' }, 'j', { de: 'die Heilige Schrift des Judentums aus Tora, Propheten und Schriften', en: 'the holy scripture of Judaism: Torah, Prophets and Writings' }],
    [{ de: 'Tora', en: 'Torah' }, 'j', { de: 'die fünf Bücher Mose; der erste Teil des Tanach', en: 'the five books of Moses; the first part of the Tanakh' }],
    [{ de: 'Bibel', en: 'Bible' }, 'c', { de: 'Altes und Neues Testament', en: 'Old and New Testament' }],
    [{ de: 'Koran', en: 'Quran' }, 'i', { de: 'nach muslimischem Glauben Gottes Offenbarung an den Propheten Mohammed, auf Arabisch', en: 'according to Muslim belief God’s revelation to the Prophet Muhammad, in Arabic' }],
    [{ de: 'Rabbiner', en: 'rabbi' }, 'j', { de: 'lehrt die Tora und entscheidet religiöse Fragen der Gemeinde', en: 'teaches the Torah and decides religious questions for the community' }],
    [{ de: 'Imam', en: 'imam' }, 'i', { de: 'leitet als Vorbeter das gemeinsame Gebet', en: 'leads communal prayer' }],
    [{ de: 'Muezzin', en: 'muezzin' }, 'i', { de: 'ruft zum Gebet', en: 'calls people to prayer' }],
    [{ de: 'Kippa', en: 'kippah' }, 'j', { de: 'traditionelle Kopfbedeckung jüdischer Männer', en: 'traditional head covering of Jewish men' }],
    [{ de: 'koscher', en: 'kosher' }, 'j', { de: 'erlaubt nach den jüdischen Speisegesetzen', en: 'allowed by the Jewish dietary laws' }],
    [{ de: 'halal', en: 'halal' }, 'i', { de: 'erlaubt nach islamischen Regeln', en: 'allowed by Islamic rules' }],
    [{ de: 'Brit Mila', en: 'Brit Milah' }, 'j', { de: 'religiöse Beschneidung eines Jungen am achten Lebenstag', en: 'religious circumcision of a boy on his eighth day' }],
    [{ de: 'Bar Mitzwa / Bat Mitzwa', en: 'Bar / Bat Mitzvah' }, 'j', { de: 'religiöse Mündigkeit: Jungen mit 13, Mädchen mit 12 Jahren', en: 'religious coming of age: boys at 13, girls at 12' }],
    [{ de: 'Taufe', en: 'baptism' }, 'c', { de: 'Aufnahme in die christliche Gemeinschaft', en: 'welcome into the Christian community' }],
    [{ de: 'Haddsch', en: 'Hajj' }, 'i', { de: 'Pilgerfahrt nach Mekka – einmal im Leben, wenn man es sich leisten kann', en: 'pilgrimage to Mecca – once in a lifetime, if one can afford it' }],
    [{ de: 'Zakat', en: 'Zakat' }, 'i', { de: 'Pflichtabgabe von einem Teil des Besitzes für Bedürftige und andere Gruppen', en: 'obligatory giving of part of one’s wealth to people in need and other groups' }],
    [{ de: 'Davidstern', en: 'Star of David' }, 'j', { de: 'gilt heute vor allem als Symbol des Judentums', en: 'today seen mainly as a symbol of Judaism' }],
    [{ de: 'Menora', en: 'menorah' }, 'j', { de: 'siebenarmiger Leuchter', en: 'seven-branched lampstand' }],
    [{ de: 'Kreuz', en: 'cross' }, 'c', { de: 'erinnert an den Tod und die Auferstehung Jesu', en: 'recalls the death and resurrection of Jesus' }],
    [{ de: 'Fisch (ΙΧΘΥΣ)', en: 'fish (ΙΧΘΥΣ)' }, 'c', { de: 'frühchristliches Symbol; die griechischen Buchstaben stehen für „Jesus Christus, Gottes Sohn, Retter“', en: 'early Christian symbol; the Greek letters stand for “Jesus Christ, Son of God, Saviour”' }],
    [{ de: 'Halbmond mit Stern', en: 'crescent and star' }, 'i', { de: 'gilt als verbreitetes Symbol des Islam', en: 'a widely used symbol of Islam' }],
  ];
  const ABRAHAM = [
    { prompt: { de: 'Auf wen berufen sich Judentum, Christentum und Islam gemeinsam als Stammvater?', en: 'Whom do Judaism, Christianity and Islam all see as their forefather?' },
      answer: { de: 'Abraham (Ibrahim)', en: 'Abraham (Ibrahim)' }, wrong: [{ de: 'Mose', en: 'Moses' }, { de: 'David', en: 'David' }, { de: 'Paulus', en: 'Paul' }] },
    { prompt: { de: 'Welchen Sohn Abrahams nennt die Bibel in der Geschichte von der Opferung?', en: 'Which son of Abraham does the Bible name in the story of the sacrifice?' },
      answer: { de: 'Isaak', en: 'Isaac' }, wrong: [{ de: 'Ismael', en: 'Ishmael' }, { de: 'Josef', en: 'Joseph' }, { de: 'Jakob', en: 'Jacob' }],
      note: { de: 'nach islamischer Überlieferung ist es Ismael', en: 'in Islamic tradition it is Ishmael' } },
    { prompt: { de: 'In welche Richtung beten Muslime?', en: 'Which direction do Muslims face when they pray?' },
      answer: { de: 'nach Mekka (zur Kaaba)', en: 'towards Mecca (the Kaaba)' }, wrong: [{ de: 'nach Jerusalem', en: 'towards Jerusalem' }, { de: 'nach Rom', en: 'towards Rome' }, { de: 'nach Norden', en: 'north' }] },
    { prompt: { de: 'In welche Richtung wenden sich Juden beim Gebet?', en: 'Which direction do Jews face when they pray?' },
      answer: { de: 'nach Jerusalem', en: 'towards Jerusalem' }, wrong: [{ de: 'nach Mekka', en: 'towards Mecca' }, { de: 'nach Rom', en: 'towards Rome' }, { de: 'nach Westen', en: 'west' }] },
    { prompt: { de: 'Wie oft am Tag ist das Pflichtgebet im Islam vorgesehen?', en: 'How many times a day is the obligatory prayer in Islam?' },
      answer: { de: 'fünfmal', en: 'five times' }, wrong: [{ de: 'einmal', en: 'once' }, { de: 'dreimal', en: 'three times' }, { de: 'zwölfmal', en: 'twelve times' }] },
    { prompt: { de: 'Was gehört nicht zu den fünf Säulen des Islam?', en: 'Which is not one of the five pillars of Islam?' },
      answer: { de: 'Taufe', en: 'baptism' }, wrong: [{ de: 'Glaubensbekenntnis', en: 'declaration of faith' }, { de: 'Gebet', en: 'prayer' }, { de: 'Fasten im Ramadan', en: 'fasting in Ramadan' }, { de: 'Pilgerfahrt nach Mekka', en: 'pilgrimage to Mecca' }, { de: 'Zakat', en: 'Zakat' }] },
    { prompt: { de: 'In welchen Städten lebte Mohammed?', en: 'In which cities did Muhammad live?' },
      answer: { de: 'Mekka und Medina', en: 'Mecca and Medina' }, wrong: [{ de: 'Rom und Athen', en: 'Rome and Athens' }, { de: 'Betlehem und Nazaret', en: 'Bethlehem and Nazareth' }, { de: 'Kairo und Bagdad', en: 'Cairo and Baghdad' }] },
  ];

  function schriften(ctx) {
    const r = Math.random();
    if (r < 0.3) { const i = Math.floor(Math.random() * ABRAHAM.length); return Quiz.choice(ctx, { ...ABRAHAM[i], key: `a${i}` }); }
    const [name, rel, what] = pick(FACTS);
    if (r < 0.65) {
      return Quiz.choice(ctx, {
        prompt: { de: 'Zu welcher Religion gehört das?', en: 'Which religion does it belong to?' },
        show: name, answer: REL[rel], options: Object.values(REL), note: what, key: `r${Quiz.L(ctx, name)}`,
      });
    }
    return Quiz.pair(ctx, FACTS.map(([n, , w]) => [n, w]), { prompt: { de: 'Was ist gemeint?', en: 'What is meant?' }, reverse: true, small: true });
  }

  Quiz.register('religion', 'religionen', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'gotteshaus', icon: '🏛️', points: 15, next: gotteshaus,
        title: { de: 'Synagoge, Kirche, Moschee', en: 'Synagogue, church, mosque' },
        desc: { de: 'Was findet man wo?', en: 'What is found where?' } },
      { id: 'schriften', icon: '📖', points: 15, next: schriften,
        title: { de: 'Glaube und Leben', en: 'Faith and life' },
        desc: { de: 'Heilige Schriften, Symbole, Rituale, Abraham', en: 'Scriptures, symbols, rituals, Abraham' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
