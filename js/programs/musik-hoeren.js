// Musik › Dur, Moll & Takt (Kernlehrplan NRW, Erprobungsstufe): Dur/Moll und Konsonanz/Dissonanz hören,
// gerader/ungerader Takt hören, Taktart im Notenbild erkennen.
(() => {
  const { rand, pick, shuffle } = UI;
  const L = (ctx, de, en) => (ctx.lang === 'de' ? de : en);

  // Dreiklang erst gebrochen, dann zusammen
  function triad(root, third) {
    const notes = [root, root + third, root + 7, root + 12];
    return () => Music.play([
      ...notes.map((m, i) => [m, i * 0.4, 0.5]),
      ...notes.slice(0, 3).map(m => [m, 1.8, 1.4, 0.18]),
    ], { midi: true });
  }

  function durMoll(ctx) {
    const root = rand(55, 67);
    const major = Math.random() < 0.5;
    const choices = [{ label: L(ctx, '😊 Dur', '😊 major'), value: 'dur' }, { label: L(ctx, '😢 Moll', '😢 minor'), value: 'moll' }];
    return {
      prompt: L(ctx, 'Klingt das nach Dur oder Moll?', 'Does this sound major or minor?'),
      audio: triad(root, major ? 4 : 3), answer: major ? 'dur' : 'moll',
      answerLabel: major ? choices[0].label : choices[1].label, choices, key: `${root}${major}`,
      review: L(ctx, major ? 'Dur-Dreiklang: große Terz unten' : 'Moll-Dreiklang: kleine Terz unten',
        major ? 'Major triad: major third at the bottom' : 'Minor triad: minor third at the bottom'),
    };
  }

  // Zwei Töne gleichzeitig: Konsonanz (Terz, Quarte, Quinte, Sexte, Oktave) oder Dissonanz (Sekunde, Tritonus, Septime)
  function konsonanz(ctx) {
    const cons = Math.random() < 0.5;
    const semis = cons ? pick([3, 4, 5, 7, 8, 9, 12]) : pick([1, 2, 6, 10, 11]);
    const low = rand(55, 67);
    const choices = [
      { label: L(ctx, 'Konsonanz – klingt ruhig', 'consonance – sounds calm'), value: 'kons' },
      { label: L(ctx, 'Dissonanz – klingt spannungsvoll', 'dissonance – sounds tense'), value: 'diss' },
    ];
    return {
      prompt: L(ctx, 'Wie klingt dieser Zusammenklang?', 'How does this sound together?'),
      audio: () => Music.play([[low, 0, 1.6, 0.18], [low + semis, 0, 1.6, 0.18]], { midi: true }),
      answer: cons ? 'kons' : 'diss', answerLabel: cons ? choices[0].label : choices[1].label, choices, key: `${low}-${semis}`,
      review: `${semis} ${L(ctx, 'Halbtöne', 'semitones')}: ${cons ? choices[0].label : choices[1].label}`,
    };
  }

  // Zählzeiten mit Betonung auf der Eins, 4 Takte
  function taktHoeren(ctx) {
    const beats = pick([2, 3, 4, 3]);
    const even = beats !== 3;
    const notes = [];
    for (let bar = 0; bar < 4; bar++) {
      for (let b = 0; b < beats; b++) {
        const t = (bar * beats + b) * 0.42;
        notes.push(b === 0 ? [84, t, 0.12, 0.4] : [77, t, 0.1, 0.1]);
      }
    }
    const choices = [
      { label: L(ctx, 'gerader Takt (2er, 4er)', 'even metre (2 or 4)'), value: 'gerade' },
      { label: L(ctx, 'ungerader Takt (3er)', 'odd metre (3)'), value: 'ungerade' },
    ];
    return {
      prompt: L(ctx, 'Zähle mit: gerader oder ungerader Takt?', 'Count along: even or odd metre?'),
      audio: () => Music.play(notes, { midi: true }), answer: even ? 'gerade' : 'ungerade',
      answerLabel: `${even ? choices[0].label : choices[1].label} – ${beats}/4`, choices, key: `h${beats}${rand(0, 9)}`,
      review: L(ctx, `Betonung alle ${beats} Schläge: ${beats}/4`, `Accent every ${beats} beats: ${beats}/4`),
    };
  }

  // Takt im Notenbild: Notenwerte zusammenzählen → 2/4, 3/4 oder 4/4
  function taktLesen(ctx) {
    const beats = pick([2, 3, 4]);
    let rest = beats * 4;
    const notes = [];
    while (rest > 0) {
      const v = pick([12, 8, 4, 4, 2].filter(x => x <= rest && !(x === 12 && rest !== 12)));
      if (v === 2) { notes.push(2, 2); rest -= 4; } else { notes.push(v); rest -= v; }
    }
    return {
      prompt: L(ctx, 'Welche Taktart passt?', 'Which time signature fits?'),
      visual: () => Music.bar(notes, 0, { beats: '?' }),
      answer: `${beats}/4`, choices: ['2/4', '3/4', '4/4'], key: notes.join('-'),
      review: `${notes.map(v => ({ 12: '3', 8: '2', 4: '1', 2: '½' }[v])).join(' + ')} = ${beats} ${L(ctx, 'Viertel', 'quarters')} → ${beats}/4`,
    };
  }

  Quiz.register('musik', 'hoeren', {
    round: 10,
    speedBonus: { ms: 9000, points: 5 },
    modes: [
      { id: 'durmoll', icon: '😊', points: 15, next: durMoll,
        title: { de: 'Dur oder Moll?', en: 'Major or minor?' },
        desc: { de: 'Dreiklänge hören', en: 'Listen to triads' } },
      { id: 'konsonanz', icon: '🎶', points: 15, next: konsonanz,
        title: { de: 'Konsonanz oder Dissonanz?', en: 'Consonance or dissonance?' },
        desc: { de: 'Zwei Töne zusammen', en: 'Two notes together' } },
      { id: 'takthoeren', icon: '🥁', points: 15, next: taktHoeren,
        title: { de: 'Takt hören', en: 'Hear the metre' },
        desc: { de: 'Gerader oder ungerader Takt?', en: 'Even or odd metre?' } },
      { id: 'taktlesen', icon: '📄', points: 15, next: taktLesen,
        title: { de: 'Taktart erkennen', en: 'Time signatures' },
        desc: { de: '2/4, 3/4 oder 4/4?', en: '2/4, 3/4 or 4/4?' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
    unmount: () => Music.stop(),
  });
})();
