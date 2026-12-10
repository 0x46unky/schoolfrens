// Religion › Bibel (Kernlehrplan NRW G9 katholisch/evangelisch, Inhaltsfeld 5: Entstehung und Aufbau der Bibel,
// Grundmotive und Gestalten der Bibel). Nur Inhalte, die für beide Konfessionen gleich sind.
// Aussagen abgeglichen mit bibleserver.com (Einheitsübersetzung 2016, Lutherbibel 2017) und Wikipedia (Dezember 2026).
(() => {
  const { el, pick, shuffle, sample, rand } = UI;
  const L = (ctx, o) => (typeof o === 'string' ? o : o[ctx.lang] || o.de);
  const term = text => () => el('div', { class: 'term', text });

  // ---------- Altes oder Neues Testament ----------
  // [de, en, 'AT'|'NT']
  const BOOKS = [
    ['Genesis (1. Buch Mose)', 'Genesis', 'AT'], ['Exodus (2. Buch Mose)', 'Exodus', 'AT'],
    ['Josua', 'Joshua', 'AT'], ['Richter', 'Judges', 'AT'], ['Rut', 'Ruth', 'AT'],
    ['1. Buch Samuel', '1 Samuel', 'AT'], ['Psalmen', 'Psalms', 'AT'], ['Jesaja', 'Isaiah', 'AT'],
    ['Jeremia', 'Jeremiah', 'AT'], ['Daniel', 'Daniel', 'AT'], ['Amos', 'Amos', 'AT'], ['Jona', 'Jonah', 'AT'],
    ['Ester', 'Esther', 'AT'], ['Micha', 'Micah', 'AT'],
    ['Matthäus', 'Matthew', 'NT'], ['Markus', 'Mark', 'NT'], ['Lukas', 'Luke', 'NT'], ['Johannes', 'John', 'NT'],
    ['Apostelgeschichte', 'Acts', 'NT'], ['Römerbrief', 'Romans', 'NT'], ['1. Korintherbrief', '1 Corinthians', 'NT'],
    ['Galaterbrief', 'Galatians', 'NT'], ['Philipperbrief', 'Philippians', 'NT'], ['Jakobusbrief', 'James', 'NT'],
    ['Offenbarung des Johannes', 'Revelation', 'NT'],
  ];
  const TESTAMENT = {
    AT: { de: 'Altes Testament', en: 'Old Testament' },
    NT: { de: 'Neues Testament', en: 'New Testament' },
  };

  function testament(ctx) {
    const [de, en, t] = pick(BOOKS);
    const name = ctx.lang === 'de' ? de : en;
    return {
      prompt: L(ctx, { de: 'In welchem Teil der Bibel steht dieses Buch?', en: 'Which part of the Bible is this book in?' }),
      visual: term(name),
      answer: t, answerLabel: L(ctx, TESTAMENT[t]),
      choices: ['AT', 'NT'].map(k => ({ label: L(ctx, TESTAMENT[k]), value: k })),
      key: de, review: `${name} → ${L(ctx, TESTAMENT[t])}`,
    };
  }

  // ---------- Aufbau und Entstehung ----------
  // { q, a, wrong: [..] } jeweils {de, en}
  const FACTS = [
    { q: { de: 'Wie viele Evangelien gibt es in der Bibel?', en: 'How many Gospels are there in the Bible?' },
      a: '4', wrong: ['2', '3', '12'] },
    { q: { de: 'Welches dieser Bücher ist kein Evangelium?', en: 'Which of these books is not a Gospel?' },
      a: { de: 'Apostelgeschichte', en: 'Acts' }, wrong: [{ de: 'Markus', en: 'Mark' }, { de: 'Lukas', en: 'Luke' }, { de: 'Johannes', en: 'John' }] },
    { q: { de: 'Was bedeutet das Wort „Evangelium“?', en: 'What does the word “Gospel” mean?' },
      a: { de: 'gute (frohe) Botschaft', en: 'good news' },
      wrong: [{ de: 'heiliges Buch', en: 'holy book' }, { de: 'alter Bund', en: 'old covenant' }, { de: 'Gebet', en: 'prayer' }] },
    { q: { de: 'Was bedeutet „Testament“ in „Altes Testament“?', en: 'What does “testament” mean in “Old Testament”?' },
      a: { de: 'Bund (zwischen Gott und den Menschen)', en: 'covenant (between God and people)' },
      wrong: [{ de: 'Erbe', en: 'inheritance' }, { de: 'Gesetz', en: 'law' }, { de: 'Geschichte', en: 'history' }] },
    { q: { de: 'Das Wort „Bibel“ kommt aus dem Griechischen und bedeutet …', en: 'The word “Bible” comes from Greek and means …' },
      a: { de: 'Bücher', en: 'books' }, wrong: [{ de: 'Wort Gottes', en: 'word of God' }, { de: 'Gesetz', en: 'law' }, { de: 'Licht', en: 'light' }] },
    { q: { de: 'In welcher Sprache wurde das Alte Testament größtenteils geschrieben?', en: 'Which language was most of the Old Testament written in?' },
      a: { de: 'Hebräisch', en: 'Hebrew' }, wrong: [{ de: 'Griechisch', en: 'Greek' }, { de: 'Latein', en: 'Latin' }, { de: 'Arabisch', en: 'Arabic' }] },
    { q: { de: 'In welcher Sprache wurde das Neue Testament geschrieben?', en: 'Which language was the New Testament written in?' },
      a: { de: 'Griechisch', en: 'Greek' }, wrong: [{ de: 'Hebräisch', en: 'Hebrew' }, { de: 'Latein', en: 'Latin' }, { de: 'Deutsch', en: 'German' }] },
    { q: { de: 'Wer übersetzte die Bibel im 16. Jahrhundert ins Deutsche?', en: 'Who translated the Bible into German in the 16th century?' },
      a: 'Martin Luther', wrong: ['Paulus', 'Johannes Gutenberg', 'Karl der Große'] },
    { q: { de: 'Mit welchem Buch beginnt die Bibel?', en: 'Which book does the Bible begin with?' },
      a: { de: 'Genesis (1. Buch Mose)', en: 'Genesis' },
      wrong: [{ de: 'Matthäus', en: 'Matthew' }, { de: 'Psalmen', en: 'Psalms' }, { de: 'Exodus (2. Buch Mose)', en: 'Exodus' }] },
    { q: { de: 'Mit welchem Buch endet die Bibel?', en: 'Which book does the Bible end with?' },
      a: { de: 'Offenbarung des Johannes', en: 'Revelation' },
      wrong: [{ de: 'Johannes', en: 'John' }, { de: 'Apostelgeschichte', en: 'Acts' }, { de: 'Römerbrief', en: 'Romans' }] },
    { q: { de: 'Wie heißen die fünf Bücher Mose im Judentum?', en: 'What are the five books of Moses called in Judaism?' },
      a: { de: 'Tora', en: 'Torah' }, wrong: [{ de: 'Koran', en: 'Quran' }, { de: 'Psalter', en: 'Psalter' }, { de: 'Evangelium', en: 'Gospel' }] },
    { q: { de: 'Für welche Religion ist das Alte Testament ebenfalls Heilige Schrift?', en: 'For which religion is the Old Testament also holy scripture?' },
      a: { de: 'Judentum', en: 'Judaism' }, wrong: [{ de: 'Islam', en: 'Islam' }, { de: 'Buddhismus', en: 'Buddhism' }, { de: 'Hinduismus', en: 'Hinduism' }] },
    { q: { de: 'Welches Buch ist eine Sammlung von 150 Liedern und Gebeten?', en: 'Which book is a collection of 150 songs and prayers?' },
      a: { de: 'Psalmen', en: 'Psalms' }, wrong: [{ de: 'Jesaja', en: 'Isaiah' }, { de: 'Genesis', en: 'Genesis' }, { de: 'Apostelgeschichte', en: 'Acts' }] },
    { q: { de: 'Wer schrieb viele der Briefe im Neuen Testament?', en: 'Who wrote many of the letters in the New Testament?' },
      a: 'Paulus', wrong: ['Mose', 'David', 'Pontius Pilatus'] },
    { q: { de: 'Wovon erzählt die Apostelgeschichte?', en: 'What does the book of Acts tell about?' },
      a: { de: 'von den Anfängen der Kirche nach Pfingsten', en: 'the beginnings of the church after Pentecost' },
      wrong: [{ de: 'von der Erschaffung der Welt', en: 'the creation of the world' }, { de: 'von der Geburt Jesu', en: 'the birth of Jesus' }, { de: 'vom Auszug aus Ägypten', en: 'the exodus from Egypt' }] },
    { q: { de: 'Die Bibel ist eher …', en: 'The Bible is more like …' },
      a: { de: 'eine Bibliothek aus vielen Büchern', en: 'a library of many books' },
      wrong: [{ de: 'ein Roman eines einzigen Autors', en: 'a novel by a single author' }, { de: 'ein Geschichtsbuch aus einem Jahr', en: 'a history book written in one year' }, { de: 'ein Lexikon', en: 'an encyclopedia' }] },
    // Textsorten (Gattungen)
    { q: { de: 'Jesus erzählt mit einem Vergleich aus dem Alltag vom Reich Gottes. Diese Textsorte heißt …', en: 'Jesus uses an everyday comparison to talk about the kingdom of God. This kind of text is called …' },
      a: { de: 'Gleichnis', en: 'parable' }, wrong: [{ de: 'Psalm', en: 'psalm' }, { de: 'Brief', en: 'letter' }, { de: 'Gesetz', en: 'law' }] },
    { q: { de: 'Ein Lied oder Gebet, in dem Menschen Gott loben, danken oder klagen, heißt …', en: 'A song or prayer in which people praise, thank or lament to God is called …' },
      a: { de: 'Psalm', en: 'psalm' }, wrong: [{ de: 'Gleichnis', en: 'parable' }, { de: 'Evangelium', en: 'Gospel' }, { de: 'Brief', en: 'letter' }] },
    { q: { de: 'Menschen, die im Auftrag Gottes sprechen und das Volk warnen oder trösten, heißen …', en: 'People who speak on God’s behalf to warn or comfort the people are called …' },
      a: { de: 'Propheten', en: 'prophets' }, wrong: [{ de: 'Apostel', en: 'apostles' }, { de: 'Pharisäer', en: 'Pharisees' }, { de: 'Könige', en: 'kings' }] },
  ];

  function aufbau(ctx) {
    const f = pick(FACTS);
    const a = L(ctx, f.a);
    return {
      prompt: L(ctx, f.q),
      answer: a, answerLabel: a,
      choices: shuffle([a, ...f.wrong.map(w => L(ctx, w))]).map(x => ({ label: x, value: x })),
      key: L(ctx, f.q), review: `${L(ctx, f.q)} → ${a}`,
    };
  }

  // ---------- Bibelstellen lesen ----------
  // Abkürzungen nach den Loccumer Richtlinien (Einheitsübersetzung und Lutherbibel gleich); [Abk., de, en, Kapitel]
  const REFS = [
    ['Ps', 'Psalmen', 'Psalms', 150], ['Jes', 'Jesaja', 'Isaiah', 66],
    ['Mt', 'Matthäus', 'Matthew', 28], ['Mk', 'Markus', 'Mark', 16], ['Lk', 'Lukas', 'Luke', 24], ['Joh', 'Johannes', 'John', 21],
    ['Apg', 'Apostelgeschichte', 'Acts', 28], ['Röm', 'Römerbrief', 'Romans', 16], ['1 Kor', '1. Korintherbrief', '1 Corinthians', 16],
    ['Offb', 'Offenbarung des Johannes', 'Revelation', 22],
  ];

  function stellen(ctx) {
    const de = ctx.lang === 'de';
    const ref = pick(REFS);
    const [abbr, nde, nen, maxCh] = ref;
    const name = de ? nde : nen;
    if (Math.random() < 0.35) {
      // Welches Buch steckt hinter der Abkürzung?
      const others = sample(REFS.filter(r => r !== ref), 3);
      return {
        prompt: L(ctx, { de: 'Für welches Buch steht diese Abkürzung?', en: 'Which book does this abbreviation stand for?' }),
        visual: term(abbr),
        answer: abbr, answerLabel: name,
        choices: shuffle([ref, ...others]).map(r => ({ label: de ? r[1] : r[2], value: r[0] })),
        key: `a${abbr}`, review: `${abbr} = ${name}`,
      };
    }
    const ch = rand(1, Math.min(maxCh, 28));
    const v = rand(2, 20);
    const sep = de ? ',' : ':';
    const kind = pick(['one', 'range', 'f', 'ff']);
    const v2 = v + rand(3, 12);
    const suffix = { one: `${v}`, range: `${v}–${v2}`, f: `${v} f.`, ff: `${v} ff.` }[kind];
    const shown = `${abbr} ${ch}${sep}${suffix}`;
    // Psalmen haben keine Kapitel, sondern sind einzelne Psalmen: „Psalm 23, Vers 1“
    const chap = (c, x) => (abbr === 'Ps' ? `Psalm ${c}, ${x}`
      : de ? `${name}, Kapitel ${c}, ${x}` : `${name}, chapter ${c}, ${x}`);
    const verse = {
      one: n => (de ? `Vers ${n}` : `verse ${n}`),
      range: n => (de ? `Verse ${n} bis ${n + (v2 - v)}` : `verses ${n} to ${n + (v2 - v)}`),
      f: n => (de ? `Verse ${n} und ${n + 1}` : `verses ${n} and ${n + 1}`),
      ff: n => (de ? `ab Vers ${n} und die folgenden` : `verse ${n} and the following ones`),
    };
    const right = chap(ch, verse[kind](v));
    const wrongKinds = shuffle(Object.keys(verse).filter(k => k !== kind));
    const pool = [
      chap(v, verse[kind](ch)),                     // Kapitel und Vers vertauscht
      chap(ch, verse[wrongKinds[0]](v)),
      chap(ch, verse[wrongKinds[1]](v)),
    ];
    if (ch === v) pool[0] = chap(ch, verse[wrongKinds[2]](v));
    return {
      prompt: L(ctx, { de: 'Was bedeutet diese Bibelstelle?', en: 'What does this Bible reference mean?' }),
      visual: term(shown),
      answer: right, answerLabel: right,
      choices: shuffle([right, ...pool]).map(x => ({ label: x, value: x })),
      key: `s${shown}`, review: `${shown} = ${right}`,
    };
  }

  // ---------- Personen der Bibel ----------
  // [Name de, Name en, Beschreibung de, Beschreibung en]
  const PEOPLE = [
    ['Abraham', 'Abraham', 'verließ auf Gottes Ruf seine Heimat; Stammvater von Juden, Christen und Muslimen', 'left his home when God called him; forefather of Jews, Christians and Muslims'],
    ['Sara', 'Sarah', 'Frau Abrahams; lachte heimlich, als ihr im hohen Alter ein Sohn verheißen wurde', 'Abraham’s wife; laughed to herself when she was promised a son in old age'],
    ['Isaak', 'Isaac', 'der Sohn von Abraham und Sara', 'the son of Abraham and Sarah'],
    ['Noach (Noah)', 'Noah', 'baute die Arche und überlebte die große Flut', 'built the ark and survived the great flood'],
    ['Mose', 'Moses', 'führte das Volk Israel aus Ägypten und empfing die Zehn Gebote', 'led the people of Israel out of Egypt and received the Ten Commandments'],
    ['Josef', 'Joseph', 'seine Brüder wollten ihn loswerden; er kam nach Ägypten und wurde dort ein mächtiger Mann', 'his brothers wanted to get rid of him; he came to Egypt and became a powerful man there'],
    ['David', 'David', 'besiegte als Hirtenjunge den Riesen Goliat und wurde König', 'defeated the giant Goliath as a shepherd boy and became king'],
    ['Jona', 'Jonah', 'floh vor Gottes Auftrag und wurde von einem großen Fisch verschlungen', 'fled from God’s task and was swallowed by a big fish'],
    ['Rut', 'Ruth', 'blieb treu bei ihrer Schwiegermutter Noomi und ging mit ihr nach Betlehem', 'stayed loyal to her mother-in-law Naomi and went with her to Bethlehem'],
    ['Adam und Eva', 'Adam and Eve', 'die ersten Menschen im Garten Eden', 'the first people in the Garden of Eden'],
    ['Maria', 'Mary', 'die Mutter Jesu', 'the mother of Jesus'],
    ['Johannes der Täufer', 'John the Baptist', 'taufte Jesus im Jordan', 'baptised Jesus in the river Jordan'],
    ['Petrus', 'Peter', 'Fischer und Jünger Jesu; verleugnete ihn dreimal', 'fisherman and disciple of Jesus; denied him three times'],
    ['Zachäus', 'Zacchaeus', 'ein Zöllner, der auf einen Baum stieg, um Jesus zu sehen', 'a tax collector who climbed a tree to see Jesus'],
    ['Paulus', 'Paul', 'hieß zuerst Saulus und verfolgte die Christen; vor Damaskus begegnete ihm Jesus; er schrieb viele Briefe', 'was first called Saul and persecuted Christians; Jesus appeared to him near Damascus; he wrote many letters'],
    ['Pontius Pilatus', 'Pontius Pilate', 'der römische Präfekt (Statthalter) von Judäa, der Jesus zum Tod verurteilte', 'the Roman prefect (governor) of Judaea who sentenced Jesus to death'],
  ];

  function personen(ctx) {
    const item = pick(PEOPLE);
    const de = ctx.lang === 'de';
    const name = de ? item[0] : item[1];
    const text = de ? item[2] : item[3];
    const others = sample(PEOPLE.filter(p => p !== item), 3);
    return {
      prompt: L(ctx, { de: 'Wer ist gemeint?', en: 'Who is it?' }),
      visual: () => el('div', { class: 'term small', text }),
      answer: item[0], answerLabel: name,
      choices: shuffle([item, ...others]).map(p => ({ label: de ? p[0] : p[1], value: p[0] })),
      key: item[0], review: `${name}: ${text}`,
    };
  }

  Quiz.register('religion', 'bibel', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'testament', icon: '📚', points: 10, next: testament,
        title: { de: 'Altes oder Neues Testament', en: 'Old or New Testament' },
        desc: { de: 'In welchem Teil steht das Buch?', en: 'Which part is the book in?' } },
      { id: 'aufbau', icon: '🏛️', points: 15, next: aufbau,
        title: { de: 'Aufbau & Entstehung', en: 'Structure & origin' },
        desc: { de: 'Evangelien, Sprachen, Textsorten', en: 'Gospels, languages, kinds of texts' } },
      { id: 'stellen', icon: '🔎', points: 15, next: stellen,
        title: { de: 'Bibelstellen lesen', en: 'Reading Bible references' },
        desc: { de: 'Mk 4,30 – Buch, Kapitel, Vers', en: 'Mk 4:30 – book, chapter, verse' } },
      { id: 'personen', icon: '👥', points: 15, next: personen,
        title: { de: 'Personen der Bibel', en: 'People in the Bible' },
        desc: { de: 'Abraham, Sara, Mose, David, Petrus …', en: 'Abraham, Sarah, Moses, David, Peter …' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
