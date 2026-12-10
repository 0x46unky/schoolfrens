// Deutsch › Rechtschreibung & Komma (Kernlehrplan NRW G9 Deutsch, Inhaltsfeld 1, Orthografie: Rechtschreib-
// strategien, Zeichensetzung bei Aufzählung, Haupt- und Nebensatz, wörtlicher Rede). Regeln abgeglichen mit
// dem amtlichen Regelwerk / Duden und Wikipedia (das und dass, ß, Komma, Anführungszeichen; Dezember 2026).
(() => {
  const { pick } = UI;

  // ---------- das oder dass ----------
  // Satz mit ___ und Lösung; „das“ lässt sich durch „dieses“, „jenes“ oder „welches“ ersetzen, „dass“ nicht.
  const DASS = [
    ['Ich hoffe, ___ du morgen kommst.', 'dass'], ['Sie weiß, ___ der Bus Verspätung hat.', 'dass'],
    ['Es ist schön, ___ du da bist.', 'dass'], ['Tim sagt, ___ er keine Zeit hat.', 'dass'],
    ['Ich glaube, ___ es bald regnet.', 'dass'], ['Wir freuen uns, ___ die Ferien beginnen.', 'dass'],
    ['Das Buch, ___ ich lese, ist spannend.', 'das'], ['Das Fahrrad, ___ dort steht, gehört mir.', 'das'],
    ['Ich mag ___ Lied sehr.', 'das'], ['Hast du ___ gesehen?', 'das'],
    ['Das Haus, ___ am Fluss liegt, ist alt.', 'das'], ['___ Wetter ist heute schön.', 'Das'],
  ];
  const DASS_NOTE = {
    dass: { de: '„dass“ leitet einen Nebensatz ein und lässt sich nicht durch „dieses“ oder „welches“ ersetzen', en: '“dass” starts a subordinate clause and cannot be replaced by “dieses” or “welches”' },
    das: { de: '„das“ lässt sich durch „dieses“, „jenes“ oder „welches“ ersetzen', en: '“das” can be replaced by “dieses”, “jenes” or “welches”' },
  };

  function dasdass(ctx) {
    const [s, a] = pick(DASS);
    const first = s.startsWith('___');
    return Quiz.choice(ctx, {
      prompt: { de: 'das oder dass?', en: '“das” or “dass”?' }, show: s, small: true,
      answer: a, options: first ? ['Das', 'Dass'] : ['das', 'dass'], note: DASS_NOTE[a.toLowerCase()],
    });
  }

  // ---------- s, ss oder ß ----------
  // [Wort mit _, Lösung, Begründung]
  const LONG = { de: 'nach langem Vokal oder Zwielaut steht ß', en: 'after a long vowel or diphthong: ß' };
  const SHORT = { de: 'nach kurzem Vokal steht ss', en: 'after a short vowel: ss' };
  const VOICED = { de: 'Verlängern hilft: man hört ein weiches s', en: 'make the word longer: you hear a soft s' };
  const SZ = [
    ['Stra_e', 'ß', LONG], ['Fu_', 'ß', LONG], ['gro_', 'ß', LONG], ['wei_', 'ß', LONG], ['Spa_', 'ß', LONG], ['flei_ig', 'ß', LONG],
    ['Flu_', 'ss', SHORT], ['Ku_', 'ss', SHORT], ['Schlo_', 'ss', SHORT], ['Ta_e', 'ss', SHORT], ['Wa_er', 'ss', SHORT], ['e_en', 'ss', SHORT],
    ['Gra_ (Gräser)', 's', VOICED], ['Hau_ (Häuser)', 's', VOICED], ['Gla_ (Gläser)', 's', VOICED], ['Mau_ (Mäuse)', 's', VOICED],
  ];

  function ssz(ctx) {
    const [w, a, why] = pick(SZ);
    return Quiz.choice(ctx, {
      prompt: { de: 'Was gehört in die Lücke?', en: 'What fills the gap?' }, show: w,
      answer: a, options: ['s', 'ss', 'ß'], note: why, key: w, review: `${w.replace('_', a)} – ${Quiz.L(ctx, why)}`,
    });
  }

  // ---------- Komma und wörtliche Rede ----------
  // { right, wrong: [...], why }
  const COMMA = [
    { right: 'Ich kaufe Äpfel, Birnen und Bananen.', wrong: ['Ich kaufe Äpfel Birnen und Bananen.', 'Ich kaufe Äpfel, Birnen, und Bananen.', 'Ich kaufe, Äpfel, Birnen und Bananen.'],
      why: { de: 'Aufzählung: Komma zwischen den Gliedern, aber nicht vor „und“', en: 'list: commas between items, but not before “und”' } },
    { right: 'Wir spielen Fußball, Basketball oder Tennis.', wrong: ['Wir spielen Fußball Basketball oder Tennis.', 'Wir spielen Fußball, Basketball, oder Tennis.', 'Wir spielen, Fußball, Basketball oder Tennis.'],
      why: { de: 'Aufzählung: kein Komma vor „oder“', en: 'list: no comma before “oder”' } },
    { right: 'Ich bleibe zu Hause, weil es regnet.', wrong: ['Ich bleibe zu Hause weil es regnet.', 'Ich bleibe, zu Hause weil es regnet.', 'Ich bleibe zu Hause weil, es regnet.'],
      why: { de: 'Haupt- und Nebensatz werden durch Komma getrennt', en: 'main and subordinate clause are separated by a comma' } },
    { right: 'Sie weiß, dass er kommt.', wrong: ['Sie weiß dass er kommt.', 'Sie weiß dass, er kommt.', 'Sie, weiß dass er kommt.'],
      why: { de: 'vor „dass“ steht ein Komma', en: 'a comma comes before “dass”' } },
    { right: 'Wenn es klingelt, öffne ich die Tür.', wrong: ['Wenn es klingelt öffne ich die Tür.', 'Wenn, es klingelt öffne ich die Tür.', 'Wenn es klingelt öffne, ich die Tür.'],
      why: { de: 'Steht der Nebensatz vorn, folgt das Komma nach ihm', en: 'if the subordinate clause comes first, the comma follows it' } },
    { right: 'Das Wetter ist schön, aber es ist kalt.', wrong: ['Das Wetter ist schön aber, es ist kalt.', 'Das Wetter ist, schön aber es ist kalt.', 'Das Wetter, ist schön aber es ist kalt.'],
      why: { de: 'vor „aber“ steht ein Komma', en: 'a comma comes before “aber”' } },
    { right: 'Mama ruft: „Das Essen ist fertig!“', wrong: ['Mama ruft „Das Essen ist fertig!“', 'Mama ruft: Das Essen ist fertig!', 'Mama ruft, „Das Essen ist fertig!“'],
      why: { de: 'Begleitsatz vorn: Doppelpunkt, dann die Rede in Anführungszeichen', en: 'introducing clause first: colon, then the speech in quotation marks' } },
    { right: '„Kommst du mit?“, fragt Lena.', wrong: ['„Kommst du mit?“ fragt Lena.', '„Kommst du mit“, fragt Lena?', '„Kommst du mit?“: fragt Lena.'],
      why: { de: 'Begleitsatz hinten: nach dem Schlusszeichen ein Komma', en: 'introducing clause after: a comma after the closing quotation mark' } },
    { right: '„Ich habe Hunger“, sagt Tim.', wrong: ['„Ich habe Hunger.“, sagt Tim.', '„Ich habe Hunger“ sagt Tim.', '„Ich habe Hunger“. sagt Tim.'],
      why: { de: 'Ein Aussagesatz als Rede verliert vor dem Begleitsatz seinen Punkt', en: 'a statement in direct speech loses its full stop before the introducing clause' } },
  ];

  function komma(ctx) {
    const c = pick(COMMA);
    return Quiz.choice(ctx, {
      prompt: { de: 'Welcher Satz ist richtig geschrieben?', en: 'Which sentence is punctuated correctly?' },
      answer: c.right, wrong: c.wrong, note: c.why, key: c.right, review: `${c.right} – ${Quiz.L(ctx, c.why)}`,
    });
  }

  Quiz.register('deutsch', 'rechtschreibung', {
    round: 10,
    speedBonus: { ms: 8000, points: 5 },
    modes: [
      { id: 'dasdass', icon: '🔤', points: 10, next: dasdass,
        title: { de: 'das oder dass', en: '“das” or “dass”' },
        desc: { de: 'Ersatzprobe mit „dieses“ oder „welches“', en: 'Replace with “dieses” or “welches”' } },
      { id: 'ssz', icon: 'ß', points: 10, next: ssz,
        title: { de: 's, ss oder ß', en: 's, ss or ß' },
        desc: { de: 'Langer oder kurzer Vokal? Wort verlängern!', en: 'Long or short vowel? Make the word longer!' } },
      { id: 'komma', icon: '❞', points: 15, speedMs: 12000, next: komma,
        title: { de: 'Komma & wörtliche Rede', en: 'Commas & direct speech' },
        desc: { de: 'Aufzählung, Nebensatz, Begleitsatz', en: 'Lists, subordinate clauses, direct speech' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'All mixed up' } },
    ],
  });
})();
