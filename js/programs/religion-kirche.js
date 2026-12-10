// Religion › Kirche & Konfessionen (Kernlehrplan NRW G9 kath. IF 4, ev. IF 4: Anfänge der Kirche, Paulus,
// Kirchenraum, katholisch und evangelisch, Ökumene). Ausgewogen formuliert: Unterschiede werden als Beschreibung
// genannt, nicht bewertet. Aussagen abgeglichen mit bibleserver.com (Apg 2, Apg 9) und Wikipedia (Pfingsten,
// Paulus von Tarsus, Paulusbriefe, Christenverfolgung, Mailänder Vereinbarung, Tabernakel, Ewiges Licht,
// Weihwasserbecken, Ambo, Kanzel, Taufbecken, Sakrament, Erstkommunion, Firmung, Konfirmation, Papst, Zölibat,
// Frauenordination, Reformation, 95 Thesen, Ökumene, Orthodoxe Kirchen; Dezember 2026).
(() => {
  const { pick } = UI;

  // ---------- Anfänge der Kirche ----------
  const START = [
    { prompt: { de: 'Was geschah an Pfingsten (Apg 2)?', en: 'What happened at Pentecost (Acts 2)?' },
      answer: { de: 'der Heilige Geist kam auf die Jünger', en: 'the Holy Spirit came to the disciples' },
      wrong: [{ de: 'Jesus wurde geboren', en: 'Jesus was born' }, { de: 'Jesus wurde getauft', en: 'Jesus was baptised' }, { de: 'Mose empfing die Zehn Gebote', en: 'Moses received the Ten Commandments' }] },
    { prompt: { de: 'Wer hielt an Pfingsten eine Predigt (Apg 2,14)?', en: 'Who preached at Pentecost (Acts 2:14)?' },
      answer: { de: 'Petrus', en: 'Peter' }, wrong: [{ de: 'Paulus', en: 'Paul' }, { de: 'Pontius Pilatus', en: 'Pontius Pilate' }, { de: 'Johannes der Täufer', en: 'John the Baptist' }] },
    { prompt: { de: 'Wie viele Menschen kamen an Pfingsten zur Gemeinschaft hinzu (Apg 2,41)?', en: 'How many people joined the community at Pentecost (Acts 2:41)?' },
      answer: { de: 'etwa 3000', en: 'about 3,000' }, wrong: [{ de: 'genau 12', en: 'exactly 12' }, { de: 'etwa 40', en: 'about 40' }, { de: 'eine Million', en: 'a million' }] },
    { prompt: { de: 'Wie hieß Paulus, als er die Christen noch verfolgte?', en: 'What was Paul called while he still persecuted Christians?' },
      answer: { de: 'Saulus', en: 'Saul' }, wrong: [{ de: 'Simon', en: 'Simon' }, { de: 'Zachäus', en: 'Zacchaeus' }, { de: 'Johannes', en: 'John' }] },
    { prompt: { de: 'Wo begegnete Saulus Jesus und änderte sein Leben (Apg 9)?', en: 'Where did Saul meet Jesus and change his life (Acts 9)?' },
      answer: { de: 'auf dem Weg nach Damaskus', en: 'on the road to Damascus' }, wrong: [{ de: 'in Betlehem', en: 'in Bethlehem' }, { de: 'am See Gennesaret', en: 'at the Sea of Galilee' }, { de: 'in Rom', en: 'in Rome' }] },
    { prompt: { de: 'Wofür ist Paulus besonders bekannt?', en: 'What is Paul especially known for?' },
      answer: { de: 'Missionsreisen und Briefe an Gemeinden', en: 'missionary journeys and letters to churches' },
      wrong: [{ de: 'den Bau der Arche', en: 'building the ark' }, { de: 'die Übersetzung der Bibel ins Deutsche', en: 'translating the Bible into German' }, { de: 'den Sieg über Goliat', en: 'defeating Goliath' }] },
    { prompt: { de: 'An welche Gemeinde schrieb Paulus keinen Brief?', en: 'To which church did Paul not write a letter?' },
      answer: { de: 'Betlehem', en: 'Bethlehem' }, wrong: [{ de: 'Korinth', en: 'Corinth' }, { de: 'Rom', en: 'Rome' }, { de: 'Philippi', en: 'Philippi' }, { de: 'Galatien', en: 'Galatia' }] },
    { prompt: { de: 'Was beendete 313 die Christenverfolgung im Römischen Reich?', en: 'What ended the persecution of Christians in the Roman Empire in 313?' },
      answer: { de: 'die Mailänder Vereinbarung (Religionsfreiheit für alle)', en: 'the Edict of Milan (religious freedom for all)' },
      wrong: [{ de: 'die Reformation', en: 'the Reformation' }, { de: 'die Bergpredigt', en: 'the Sermon on the Mount' }, { de: 'das Pfingstfest', en: 'Pentecost' }] },
  ];
  const anfaenge = ctx => { const i = Math.floor(Math.random() * START.length); return Quiz.choice(ctx, { ...START[i], key: `s${i}` }); };

  // ---------- Kirchenraum ----------
  const ROOM = [
    [{ de: 'Taufbecken (Taufstein)', en: 'font' }, { de: 'hier wird getauft', en: 'where baptisms take place' }],
    [{ de: 'Ambo', en: 'ambo (lectern)' }, { de: 'von hier werden die biblischen Lesungen vorgetragen', en: 'where the Bible readings are read from' }],
    [{ de: 'Kanzel', en: 'pulpit' }, { de: 'erhöhter Ort für die Predigt; in katholischen Kirchen heute selten genutzt', en: 'raised place for preaching; rarely used in Catholic churches today' }],
    [{ de: 'Tabernakel', en: 'tabernacle' }, { de: 'hier werden die geweihten Hostien aufbewahrt (vor allem in katholischen Kirchen)', en: 'where the consecrated hosts are kept (mainly in Catholic churches)' }],
    [{ de: 'Ewiges Licht', en: 'sanctuary lamp' }, { de: 'zeigt an, wo der Tabernakel steht', en: 'shows where the tabernacle is' }],
    [{ de: 'Weihwasserbecken', en: 'holy water font' }, { de: 'am Eingang katholischer Kirchen', en: 'at the entrance of Catholic churches' }],
  ];
  const raum = ctx => (Math.random() < 0.6
    ? Quiz.pair(ctx, ROOM, { prompt: { de: 'Was ist das?', en: 'What is it?' }, reverse: true, small: true })
    : Quiz.pair(ctx, ROOM, { prompt: { de: 'Wozu dient das?', en: 'What is it for?' } }));

  // ---------- Katholisch, evangelisch, gemeinsam ----------
  const K = { de: 'katholisch', en: 'Catholic' }, E = { de: 'evangelisch', en: 'Protestant' }, B = { de: 'beide', en: 'both' };
  const WHO = [
    [{ de: 'Firmung', en: 'confirmation (Catholic)' }, K, { de: 'eines der sieben Sakramente; meist mit 12 bis 16 Jahren', en: 'one of the seven sacraments; usually at 12 to 16' }],
    [{ de: 'Erstkommunion', en: 'First Communion' }, K, { de: 'in Deutschland meist im 3. Schuljahr', en: 'in Germany usually in year 3' }],
    [{ de: 'Konfirmation', en: 'confirmation (Protestant)' }, E, { de: 'meist mit etwa 14 Jahren', en: 'usually at about 14' }],
    [{ de: 'sieben Sakramente', en: 'seven sacraments' }, K, { de: 'Taufe, Firmung, Eucharistie, Buße, Krankensalbung, Weihe, Ehe', en: 'baptism, confirmation, Eucharist, penance, anointing of the sick, holy orders, marriage' }],
    [{ de: 'zwei Sakramente: Taufe und Abendmahl', en: 'two sacraments: baptism and Communion' }, E, null],
    [{ de: 'Papst als Oberhaupt (Bischof von Rom)', en: 'the Pope as head (Bishop of Rome)' }, K, null],
    [{ de: 'Pfarrerinnen und Pfarrer, die heiraten dürfen', en: 'women and men as ministers who may marry' }, E, { de: 'in der lateinischen katholischen Kirche gilt für Priester der Zölibat', en: 'in the Latin Catholic Church priests are bound to celibacy' }],
    [{ de: 'Reformationstag am 31. Oktober', en: 'Reformation Day on 31 October' }, E, null],
    [{ de: 'Taufe', en: 'baptism' }, B, { de: 'beide erkennen die Taufe als Sakrament an', en: 'both recognise baptism as a sacrament' }],
    [{ de: 'Bibel mit Altem und Neuem Testament', en: 'Bible with Old and New Testament' }, B, null],
    [{ de: 'Weihnachten, Ostern und Pfingsten', en: 'Christmas, Easter and Pentecost' }, B, null],
  ];
  const FACTS = [
    { prompt: { de: 'Mit wem und wann begann die Reformation?', en: 'Who started the Reformation, and when?' },
      answer: { de: 'Martin Luther, 1517', en: 'Martin Luther, 1517' }, wrong: [{ de: 'Paulus, 313', en: 'Paul, 313' }, { de: 'Papst Franziskus, 2013', en: 'Pope Francis, 2013' }, { de: 'Kaiser Augustus, 1', en: 'Emperor Augustus, 1' }] },
    { prompt: { de: 'Was bedeutet Ökumene?', en: 'What does ecumenism mean?' },
      answer: { de: 'Dialog und Zusammenarbeit der christlichen Konfessionen', en: 'dialogue and cooperation between Christian denominations' },
      wrong: [{ de: 'eine Pilgerfahrt nach Rom', en: 'a pilgrimage to Rome' }, { de: 'ein Fest im Advent', en: 'a festival in Advent' }, { de: 'ein Teil des Kirchenraums', en: 'a part of a church building' }] },
    { prompt: { de: 'Welche christliche Konfession ist nach der katholischen die zweitgrößte?', en: 'Which Christian tradition is the second largest after the Catholic Church?' },
      answer: { de: 'die orthodoxen Kirchen', en: 'the Orthodox churches' },
      wrong: [{ de: 'die Zeugen Jehovas', en: 'Jehovah’s Witnesses' }, { de: 'die Pharisäer', en: 'the Pharisees' }, { de: 'die Essener', en: 'the Essenes' }] },
  ];

  function konfessionen(ctx) {
    if (Math.random() < 0.25) { const i = Math.floor(Math.random() * FACTS.length); return Quiz.choice(ctx, { ...FACTS[i], key: `f${i}` }); }
    const [what, who, note] = pick(WHO);
    return Quiz.choice(ctx, {
      prompt: { de: 'Katholisch, evangelisch oder beide?', en: 'Catholic, Protestant or both?' },
      show: what, answer: who, options: [K, E, B], note,
    });
  }

  Quiz.register('religion', 'kirche', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'anfaenge', icon: '🔥', points: 15, next: anfaenge,
        title: { de: 'Anfänge der Kirche', en: 'The early church' },
        desc: { de: 'Pfingsten, Paulus, die ersten Christen', en: 'Pentecost, Paul, the first Christians' } },
      { id: 'raum', icon: '⛪', points: 10, next: raum,
        title: { de: 'Im Kirchenraum', en: 'Inside a church' },
        desc: { de: 'Taufbecken, Ambo, Tabernakel …', en: 'Font, ambo, tabernacle …' } },
      { id: 'konfessionen', icon: '🤝', points: 15, next: konfessionen,
        title: { de: 'Katholisch & evangelisch', en: 'Catholic & Protestant' },
        desc: { de: 'Gemeinsamkeiten und Unterschiede, Ökumene', en: 'What they share and how they differ, ecumenism' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
