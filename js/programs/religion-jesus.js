// Religion › Jesus und seine Zeit (Kernlehrplan NRW G9 kath. IF 3, ev. IF 3: Jesus von Nazaret in seiner Zeit
// und Umwelt, Stationen seines Lebens). Ortsnamen nach der Einheitsübersetzung 2016, Lutherbibel 2017 in
// Klammern, wo sie abweicht (bibleserver.com). Aussagen abgeglichen mit bibleserver.com und Wikipedia
// (Pharisäer, Sadduzäer, Zeloten, Essener, Samaritaner, Pontius Pilatus, Aramäische Sprache, Bergpredigt,
// Apostel; Dezember 2026).
(() => {
  const { pick, rand } = UI;

  // ---------- Orte ----------
  const PLACES = [
    [{ de: 'Betlehem (Bethlehem)', en: 'Bethlehem' }, { de: 'hier wurde Jesus geboren (Mt 2, Lk 2)', en: 'where Jesus was born (Mt 2, Lk 2)' }],
    [{ de: 'Nazaret (Nazareth)', en: 'Nazareth' }, { de: 'hier wuchs Jesus auf (Lk 2)', en: 'where Jesus grew up (Lk 2)' }],
    [{ de: 'Jordan', en: 'river Jordan' }, { de: 'hier ließ sich Jesus von Johannes taufen (Mt 3)', en: 'where Jesus was baptised by John (Mt 3)' }],
    [{ de: 'See Gennesaret (Genezareth)', en: 'Sea of Galilee' }, { de: 'hier berief Jesus Fischer zu Jüngern (Mt 4, Lk 5)', en: 'where Jesus called fishermen to be disciples (Mt 4, Lk 5)' }],
    [{ de: 'Kafarnaum (Kapernaum)', en: 'Capernaum' }, { de: 'Ort am See, in dem Jesus wohnte, als er in Galiläa wirkte (Mt 4)', en: 'town by the lake where Jesus lived while working in Galilee (Mt 4)' }],
    [{ de: 'Jerusalem', en: 'Jerusalem' }, { de: 'hier zog Jesus feierlich ein und hier starb er (Lk 19, Mk 15)', en: 'where Jesus made his entry and where he died (Lk 19, Mk 15)' }],
    [{ de: 'Golgota (Golgatha)', en: 'Golgotha' }, { de: 'Ort der Kreuzigung (Mk 15)', en: 'place of the crucifixion (Mk 15)' }],
  ];
  const orte = ctx => (Math.random() < 0.6
    ? Quiz.pair(ctx, PLACES, { prompt: { de: 'Welcher Ort ist gemeint?', en: 'Which place is meant?' }, reverse: true, small: true })
    : Quiz.pair(ctx, PLACES, { prompt: { de: 'Was geschah hier?', en: 'What happened here?' } }));

  // ---------- Stationen in der richtigen Reihenfolge ----------
  const STEPS = [
    { de: 'Geburt in Betlehem', en: 'birth in Bethlehem' },
    { de: 'Taufe im Jordan', en: 'baptism in the Jordan' },
    { de: 'Berufung der ersten Jünger', en: 'calling of the first disciples' },
    { de: 'Wirken in Galiläa', en: 'work in Galilee' },
    { de: 'Einzug in Jerusalem', en: 'entry into Jerusalem' },
    { de: 'letztes Abendmahl', en: 'the Last Supper' },
    { de: 'Kreuzigung', en: 'crucifixion' },
    { de: 'Auferstehung – das leere Grab', en: 'resurrection – the empty tomb' },
  ];
  function stationen(ctx) {
    if (Math.random() < 0.5) {
      const i = rand(0, STEPS.length - 2);
      return Quiz.choice(ctx, {
        prompt: { de: 'Was kommt danach?', en: 'What comes next?' },
        show: STEPS[i], answer: STEPS[i + 1], wrong: STEPS.filter((_, k) => k !== i && k !== i + 1), key: `n${i}`,
      });
    }
    let a = rand(0, STEPS.length - 1), b;
    do { b = rand(0, STEPS.length - 1); } while (b === a);
    return Quiz.choice(ctx, {
      prompt: { de: 'Was geschah zuerst?', en: 'What happened first?' },
      answer: STEPS[Math.min(a, b)], options: [STEPS[a], STEPS[b]], key: `f${Math.min(a, b)}-${Math.max(a, b)}`,
      review: `${Quiz.L(ctx, STEPS[Math.min(a, b)])} → ${Quiz.L(ctx, STEPS[Math.max(a, b)])}`,
    });
  }

  // ---------- Menschen zur Zeit Jesu ----------
  const GROUPS = [
    [{ de: 'Pharisäer', en: 'Pharisees' }, { de: 'wollten die Tora und die Überlieferung auch im Alltag genau einhalten', en: 'wanted to keep the Torah and tradition carefully in everyday life' }],
    [{ de: 'Sadduzäer', en: 'Sadducees' }, { de: 'Oberschicht, eng verbunden mit den Priestern am Tempel', en: 'upper class, closely linked to the priests at the Temple' }],
    [{ de: 'Zeloten', en: 'Zealots' }, { de: 'leisteten bewaffneten Widerstand gegen die römische Besatzung', en: 'fought against the Roman occupation' }],
    [{ de: 'Essener', en: 'Essenes' }, { de: 'strenge jüdische Gemeinschaft, die fern der Städte lebte', en: 'strict Jewish community that lived away from the cities' }],
    [{ de: 'Zöllner', en: 'tax collectors' }, { de: 'trieben Zölle ein und galten vielen als Sünder (Lk 5)', en: 'collected tolls and were seen by many as sinners (Lk 5)' }],
    [{ de: 'Samariter', en: 'Samaritans' }, { de: 'Nachbarvolk mit eigenem Heiligtum auf dem Berg Garizim', en: 'neighbouring people with their own sanctuary on Mount Gerizim' }],
    [{ de: 'Schriftgelehrte', en: 'scribes' }, { de: 'Fachleute für die Auslegung der Tora', en: 'experts in interpreting the Torah' }],
    [{ de: 'Pontius Pilatus', en: 'Pontius Pilate' }, { de: 'römischer Präfekt (Statthalter) von Judäa, verurteilte Jesus', en: 'Roman prefect (governor) of Judaea who condemned Jesus' }],
    [{ de: 'Kaiser Augustus', en: 'Emperor Augustus' }, { de: 'römischer Kaiser zur Zeit der Geburt Jesu (Lk 2)', en: 'Roman emperor when Jesus was born (Lk 2)' }],
    [{ de: 'König Herodes', en: 'King Herod' }, { de: 'König zur Zeit der Geburt Jesu (Mt 2)', en: 'king when Jesus was born (Mt 2)' }],
  ];
  const menschen = ctx => Quiz.pair(ctx, GROUPS, { prompt: { de: 'Wer ist gemeint?', en: 'Who is meant?' }, reverse: true, small: true });

  // ---------- Begriffe, Gleichnisse ----------
  const TERMS = [
    { prompt: { de: '„Christus“ (griechisch) und „Messias“ (hebräisch) bedeuten beide …', en: '“Christ” (Greek) and “Messiah” (Hebrew) both mean …' },
      answer: { de: 'der Gesalbte', en: 'the anointed one' }, wrong: [{ de: 'der König der Römer', en: 'king of the Romans' }, { de: 'der Zimmermann', en: 'the carpenter' }, { de: 'der Fischer', en: 'the fisherman' }] },
    { prompt: { de: 'Welcher Religion gehörte Jesus an?', en: 'Which religion did Jesus belong to?' },
      answer: { de: 'dem Judentum – Jesus war Jude', en: 'Judaism – Jesus was a Jew' }, wrong: [{ de: 'dem Islam', en: 'Islam' }, { de: 'der römischen Religion', en: 'the Roman religion' }, { de: 'keiner', en: 'none' }] },
    { prompt: { de: 'Welche Sprache war die Muttersprache Jesu?', en: 'What was Jesus’ mother tongue?' },
      answer: { de: 'Aramäisch', en: 'Aramaic' }, wrong: [{ de: 'Latein', en: 'Latin' }, { de: 'Arabisch', en: 'Arabic' }, { de: 'Deutsch', en: 'German' }] },
    { prompt: { de: 'Wie viele Männer wählte Jesus als engsten Kreis aus (Mk 3)?', en: 'How many men did Jesus choose as his closest circle (Mk 3)?' },
      answer: '12', wrong: ['3', '7', '40'] },
    { prompt: { de: 'Wo steht die Bergpredigt?', en: 'Where is the Sermon on the Mount?' },
      answer: { de: 'im Matthäusevangelium, Kapitel 5 bis 7', en: 'in Matthew, chapters 5 to 7' },
      wrong: [{ de: 'im Buch Genesis', en: 'in Genesis' }, { de: 'in der Apostelgeschichte', en: 'in Acts' }, { de: 'in den Psalmen', en: 'in Psalms' }] },
    { prompt: { de: 'Ein Mann hatte zwei Söhne; der jüngere verlässt das Haus und kehrt reumütig zurück. Welches Gleichnis ist das?', en: 'A man had two sons; the younger leaves home and comes back sorry. Which parable is it?' },
      answer: { de: 'vom verlorenen Sohn (Lk 15)', en: 'the Prodigal Son (Lk 15)' }, wrong: [{ de: 'vom barmherzigen Samariter', en: 'the Good Samaritan' }, { de: 'vom verlorenen Schaf', en: 'the Lost Sheep' }, { de: 'vom Senfkorn', en: 'the Mustard Seed' }] },
    { prompt: { de: 'Ein Fremder hilft einem Überfallenen, an dem andere vorbeigegangen sind. Welches Gleichnis ist das?', en: 'A stranger helps a man who was attacked, after others walked past. Which parable is it?' },
      answer: { de: 'vom barmherzigen Samariter (Lk 10)', en: 'the Good Samaritan (Lk 10)' }, wrong: [{ de: 'vom verlorenen Sohn', en: 'the Prodigal Son' }, { de: 'vom verlorenen Schaf', en: 'the Lost Sheep' }, { de: 'vom Sämann', en: 'the Sower' }] },
    { prompt: { de: 'Ein Hirte lässt 99 Schafe zurück, um eines zu suchen. Welches Gleichnis ist das?', en: 'A shepherd leaves 99 sheep to look for one. Which parable is it?' },
      answer: { de: 'vom verlorenen Schaf (Lk 15)', en: 'the Lost Sheep (Lk 15)' }, wrong: [{ de: 'vom verlorenen Sohn', en: 'the Prodigal Son' }, { de: 'vom barmherzigen Samariter', en: 'the Good Samaritan' }, { de: 'vom Senfkorn', en: 'the Mustard Seed' }] },
    { prompt: { de: 'Wer stieg auf einen Maulbeerfeigenbaum, um Jesus zu sehen (Lk 19)?', en: 'Who climbed a sycamore-fig tree to see Jesus (Lk 19)?' },
      answer: { de: 'der Zöllner Zachäus', en: 'Zacchaeus, the tax collector' }, wrong: [{ de: 'Petrus', en: 'Peter' }, { de: 'Pontius Pilatus', en: 'Pontius Pilate' }, { de: 'Johannes der Täufer', en: 'John the Baptist' }] },
  ];
  const begriffe = ctx => { const i = Math.floor(Math.random() * TERMS.length); return Quiz.choice(ctx, { ...TERMS[i], key: `t${i}` }); };

  Quiz.register('religion', 'jesus', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'orte', icon: '🗺️', points: 10, next: orte,
        title: { de: 'Orte', en: 'Places' },
        desc: { de: 'Betlehem, Nazaret, Jordan, Jerusalem …', en: 'Bethlehem, Nazareth, Jordan, Jerusalem …' } },
      { id: 'stationen', icon: '👣', points: 15, next: stationen,
        title: { de: 'Stationen seines Lebens', en: 'Stages of his life' },
        desc: { de: 'Von der Geburt bis zur Auferstehung', en: 'From birth to resurrection' } },
      { id: 'menschen', icon: '👥', points: 15, next: menschen,
        title: { de: 'Menschen zur Zeit Jesu', en: 'People of his time' },
        desc: { de: 'Pharisäer, Zöllner, Samariter, Römer …', en: 'Pharisees, tax collectors, Samaritans, Romans …' } },
      { id: 'begriffe', icon: '💬', points: 15, next: begriffe,
        title: { de: 'Begriffe & Gleichnisse', en: 'Terms & parables' },
        desc: { de: 'Messias, Bergpredigt, verlorener Sohn …', en: 'Messiah, Sermon on the Mount, Prodigal Son …' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
