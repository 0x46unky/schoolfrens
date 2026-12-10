// Religion › Feste & Kirchenjahr (Kernlehrplan NRW G9 kath. IF 4/7, ev. IF 7: Feste im Jahreskreis;
// christliche, jüdische und muslimische Feiertage). Aussagen abgeglichen mit Wikipedia (Kirchenjahr, Advent,
// Weihnachten, Erscheinung des Herrn, Aschermittwoch, Gründonnerstag, Christi Himmelfahrt, Pfingsten,
// Reformationstag, Martin von Tours, Nikolaus von Myra, Schabbat, Pessach, Jom Kippur, Rosch ha-Schana, Sukkot,
// Schawuot, Chanukka, Purim, Ramadan, Islamisches Opferfest) und bibleserver.com (Dezember 2026).
(() => {
  const { pick, rand } = UI;

  // ---------- Kirchenjahr: Reihenfolge ----------
  const YEAR = [
    { de: 'Advent', en: 'Advent' }, { de: 'Weihnachten', en: 'Christmas' },
    { de: 'Erscheinung des Herrn / Dreikönig (6. Januar)', en: 'Epiphany (6 January)' },
    { de: 'Aschermittwoch', en: 'Ash Wednesday' }, { de: 'Palmsonntag', en: 'Palm Sunday' },
    { de: 'Gründonnerstag', en: 'Maundy Thursday' }, { de: 'Karfreitag', en: 'Good Friday' },
    { de: 'Ostern', en: 'Easter' }, { de: 'Christi Himmelfahrt', en: 'Ascension Day' }, { de: 'Pfingsten', en: 'Pentecost' },
  ];

  function kirchenjahr(ctx) {
    const r = Math.random();
    if (r < 0.2) {
      return Quiz.choice(ctx, {
        prompt: { de: 'Womit beginnt das Kirchenjahr (katholisch und evangelisch)?', en: 'What does the church year begin with (Catholic and Protestant)?' },
        answer: { de: 'mit dem 1. Advent', en: 'with the first Sunday of Advent' },
        wrong: [{ de: 'mit Neujahr am 1. Januar', en: 'with New Year’s Day' }, { de: 'mit Ostern', en: 'with Easter' }, { de: 'mit Weihnachten', en: 'with Christmas' }],
        key: 'start',
      });
    }
    // Zwei Feste: welches kommt im Kirchenjahr zuerst?
    let a = rand(0, YEAR.length - 1), b;
    do { b = rand(0, YEAR.length - 1); } while (b === a);
    const first = Math.min(a, b);
    return Quiz.choice(ctx, {
      prompt: { de: 'Was kommt im Kirchenjahr zuerst?', en: 'Which comes first in the church year?' },
      answer: YEAR[first], options: [YEAR[a], YEAR[b]],
      key: `o${Math.min(a, b)}-${Math.max(a, b)}`,
      review: `${Quiz.L(ctx, YEAR[Math.min(a, b)])} → ${Quiz.L(ctx, YEAR[Math.max(a, b)])}`,
    });
  }

  // ---------- Christliche Feste: Bedeutung ----------
  const CHRIST = [
    [{ de: 'Advent', en: 'Advent' }, { de: 'Vorbereitung auf Weihnachten; hat immer vier Sonntage', en: 'getting ready for Christmas; always has four Sundays' }],
    [{ de: 'Weihnachten', en: 'Christmas' }, { de: 'Fest der Geburt Jesu; Festtag ist der 25. Dezember', en: 'celebrates the birth of Jesus; the feast day is 25 December' }],
    [{ de: 'Erscheinung des Herrn / Dreikönig', en: 'Epiphany' }, { de: 'am 6. Januar; erinnert an die Sterndeuter (Weisen) aus dem Osten', en: 'on 6 January; remembers the wise men from the East' }],
    [{ de: 'Aschermittwoch', en: 'Ash Wednesday' }, { de: 'mit ihm beginnt die vierzigtägige Fastenzeit', en: 'the forty days of Lent begin with it' }],
    [{ de: 'Palmsonntag', en: 'Palm Sunday' }, { de: 'erinnert an den Einzug Jesu in Jerusalem', en: 'remembers Jesus entering Jerusalem' }],
    [{ de: 'Gründonnerstag', en: 'Maundy Thursday' }, { de: 'erinnert an das letzte Abendmahl am Abend vor der Kreuzigung', en: 'remembers the Last Supper on the evening before the crucifixion' }],
    [{ de: 'Karfreitag', en: 'Good Friday' }, { de: 'erinnert an die Kreuzigung und den Tod Jesu', en: 'remembers the crucifixion and death of Jesus' }],
    [{ de: 'Ostern', en: 'Easter' }, { de: 'Fest der Auferstehung Jesu; am Sonntag nach dem ersten Frühlingsvollmond', en: 'celebrates the resurrection of Jesus; on the Sunday after the first full moon of spring' }],
    [{ de: 'Christi Himmelfahrt', en: 'Ascension Day' }, { de: 'Aufnahme Jesu in den Himmel; am 40. Tag der Osterzeit, immer ein Donnerstag', en: 'Jesus is taken up into heaven; on the 40th day of Easter, always a Thursday' }],
    [{ de: 'Pfingsten', en: 'Pentecost' }, { de: 'der Heilige Geist kommt auf die Jünger; wird auch als Gründung der Kirche verstanden', en: 'the Holy Spirit comes to the disciples; also seen as the founding of the church' }],
    [{ de: 'Erntedank', en: 'Harvest Festival' }, { de: 'Dank für die Ernte; meist am ersten Sonntag im Oktober', en: 'thanks for the harvest; usually on the first Sunday in October' }],
    [{ de: 'Reformationstag', en: 'Reformation Day' }, { de: 'am 31. Oktober; erinnert an den Beginn der Reformation durch Martin Luther 1517', en: 'on 31 October; remembers the start of the Reformation by Martin Luther in 1517' }],
    [{ de: 'Sankt Martin', en: 'St Martin’s Day' }, { de: 'am 11. November; Martin teilte seinen Mantel mit einem Armen', en: 'on 11 November; Martin shared his cloak with a poor man' }],
    [{ de: 'Nikolaus', en: 'St Nicholas’ Day' }, { de: 'am 6. Dezember; erinnert an den Bischof von Myra', en: 'on 6 December; remembers the Bishop of Myra' }],
  ];
  const christlich = ctx => (Math.random() < 0.5
    ? Quiz.pair(ctx, CHRIST, { prompt: { de: 'Welches Fest ist gemeint?', en: 'Which festival is it?' }, reverse: true, small: true })
    : Quiz.pair(ctx, CHRIST, { prompt: { de: 'Woran erinnert dieses Fest?', en: 'What is this festival about?' } }));

  // ---------- Jüdische und muslimische Feste ----------
  const REL = { j: { de: 'Judentum', en: 'Judaism' }, c: { de: 'Christentum', en: 'Christianity' }, i: { de: 'Islam', en: 'Islam' } };
  const OTHER = [
    ['j', { de: 'Schabbat', en: 'Shabbat' }, { de: 'Ruhetag von Freitagabend bis Samstagabend', en: 'day of rest from Friday evening to Saturday evening' }],
    ['j', { de: 'Pessach', en: 'Passover' }, { de: 'erinnert an den Auszug aus Ägypten; man isst ungesäuertes Brot (Mazza)', en: 'remembers the exodus from Egypt; people eat unleavened bread (matzah)' }],
    ['j', { de: 'Jom Kippur', en: 'Yom Kippur' }, { de: 'Versöhnungstag; strenger Ruhe- und Fastentag', en: 'Day of Atonement; a strict day of rest and fasting' }],
    ['j', { de: 'Rosch ha-Schana', en: 'Rosh Hashanah' }, { de: 'jüdisches Neujahrsfest', en: 'Jewish New Year' }],
    ['j', { de: 'Sukkot', en: 'Sukkot' }, { de: 'Laubhüttenfest; erinnert an die Wanderung durch die Wüste', en: 'Feast of Tabernacles; remembers the journey through the desert' }],
    ['j', { de: 'Schawuot', en: 'Shavuot' }, { de: 'Wochenfest; erinnert an die Gabe der Tora', en: 'Feast of Weeks; remembers the giving of the Torah' }],
    ['j', { de: 'Chanukka', en: 'Hanukkah' }, { de: 'achttägiges Lichterfest; erinnert an die Wiedereinweihung des Tempels', en: 'eight-day festival of lights; remembers the rededication of the Temple' }],
    ['j', { de: 'Purim', en: 'Purim' }, { de: 'erinnert an die Rettung der Juden im Perserreich, zu der Königin Ester beitrug', en: 'remembers how the Jews in Persia were saved, with help from Queen Esther' }],
    ['i', { de: 'Ramadan', en: 'Ramadan' }, { de: 'Fastenmonat: gefastet wird von der Morgendämmerung bis Sonnenuntergang', en: 'month of fasting from dawn to sunset' }],
    ['i', { de: 'Fest des Fastenbrechens', en: 'Eid al-Fitr' }, { de: 'wird am Ende des Fastenmonats Ramadan gefeiert', en: 'celebrated at the end of the fasting month of Ramadan' }],
    ['i', { de: 'Opferfest', en: 'Eid al-Adha' }, { de: 'erinnert daran, dass Ibrahim (Abraham) bereit war, seinen Sohn zu opfern', en: 'remembers that Ibrahim (Abraham) was ready to sacrifice his son' }],
    ['c', { de: 'Pfingsten', en: 'Pentecost' }, { de: 'der Heilige Geist kommt auf die Jünger', en: 'the Holy Spirit comes to the disciples' }],
    ['c', { de: 'Ostern', en: 'Easter' }, { de: 'Fest der Auferstehung Jesu', en: 'celebrates the resurrection of Jesus' }],
  ];
  const FACTS = [
    { prompt: { de: 'Warum wandern die islamischen Feste jedes Jahr durch den Kalender?', en: 'Why do Islamic festivals move through the calendar each year?' },
      answer: { de: 'der islamische Kalender richtet sich nach dem Mond; die Feste rücken meist 11 Tage früher', en: 'the Islamic calendar follows the moon; festivals usually move 11 days earlier' },
      wrong: [{ de: 'sie werden jedes Jahr neu ausgelost', en: 'they are drawn by lot each year' }, { de: 'sie richten sich nach dem Wetter', en: 'they depend on the weather' }, { de: 'sie wandern gar nicht', en: 'they do not move at all' }] },
    { prompt: { de: 'Wie viele Tage dauert Chanukka?', en: 'How many days does Hanukkah last?' },
      answer: '8', wrong: ['1', '3', '40'] },
    { prompt: { de: 'Welches Brot isst man an Pessach?', en: 'Which bread is eaten at Passover?' },
      answer: { de: 'ungesäuertes Brot (Mazza)', en: 'unleavened bread (matzah)' },
      wrong: [{ de: 'Hefezopf', en: 'plaited yeast bread' }, { de: 'Vollkornbrot', en: 'wholemeal bread' }, { de: 'kein Brot', en: 'no bread' }] },
  ];

  function weltreligionen(ctx) {
    const r = Math.random();
    if (r < 0.15) { const i = rand(0, FACTS.length - 1); return Quiz.choice(ctx, { ...FACTS[i], key: `x${i}` }); }
    const [rel, name, what] = pick(OTHER);
    if (r < 0.55) {
      return Quiz.choice(ctx, {
        prompt: { de: 'Zu welcher Religion gehört dieses Fest?', en: 'Which religion does this festival belong to?' },
        show: name, answer: REL[rel], options: Object.values(REL), note: what, key: `r${Quiz.L(ctx, name)}`,
      });
    }
    return Quiz.pair(ctx, OTHER.map(([, n, w]) => [n, w]), { prompt: { de: 'Welches Fest ist gemeint?', en: 'Which festival is it?' }, reverse: true, small: true });
  }

  Quiz.register('religion', 'feste', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'kirchenjahr', icon: '🔄', points: 10, next: kirchenjahr,
        title: { de: 'Kirchenjahr', en: 'The church year' },
        desc: { de: 'Welches Fest kommt zuerst?', en: 'Which festival comes first?' } },
      { id: 'christlich', icon: '🕯️', points: 15, next: christlich,
        title: { de: 'Christliche Feste', en: 'Christian festivals' },
        desc: { de: 'Weihnachten, Ostern, Pfingsten, Sankt Martin …', en: 'Christmas, Easter, Pentecost, St Martin …' } },
      { id: 'weltreligionen', icon: '🌍', points: 15, next: weltreligionen,
        title: { de: 'Jüdische & muslimische Feste', en: 'Jewish & Muslim festivals' },
        desc: { de: 'Schabbat, Pessach, Chanukka, Ramadan, Opferfest …', en: 'Shabbat, Passover, Hanukkah, Ramadan, Eid …' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
