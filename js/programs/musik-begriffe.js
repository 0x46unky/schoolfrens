// Musik › Zeichen & Begriffe (Kernlehrplan NRW, Erprobungsstufe): Dynamik, Tempo, Artikulation, Vorzeichen.
(() => {
  const { pick, shuffle, svg, sample } = UI;
  const L = (ctx, de, en) => (ctx.lang === 'de' ? de : en);

  // ---------- Dynamik ----------
  const DYN = [
    ['pp', 'sehr leise (pianissimo)', 'very quiet (pianissimo)'], ['p', 'leise (piano)', 'quiet (piano)'],
    ['mp', 'mittelleise (mezzopiano)', 'moderately quiet (mezzo piano)'], ['mf', 'mittellaut (mezzoforte)', 'moderately loud (mezzo forte)'],
    ['f', 'laut (forte)', 'loud (forte)'], ['ff', 'sehr laut (fortissimo)', 'very loud (fortissimo)'],
    ['cresc', 'lauter werden (crescendo)', 'getting louder (crescendo)'], ['decresc', 'leiser werden (decrescendo)', 'getting quieter (decrescendo)'],
  ];

  function dynSign(sign) {
    const s = svg('svg', { viewBox: '0 0 220 110', width: 220, height: 110, class: 'music' });
    if (sign === 'cresc' || sign === 'decresc') {
      const [a, b] = sign === 'cresc' ? [30, 190] : [190, 30];
      s.append(svg('path', { d: `M ${b} 35 L ${a} 55 L ${b} 75`, fill: 'none', stroke: 'currentColor', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
    } else {
      s.append(svg('text', { x: 110, y: 58, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'dyn' }, sign));
    }
    return s;
  }

  function dynamik(ctx) {
    const [sign, de, en] = pick(DYN);
    const meaning = L(ctx, de, en);
    const others = sample(DYN.filter(d => d[0] !== sign), 3);
    return {
      prompt: L(ctx, 'Was bedeutet dieses Zeichen?', 'What does this sign mean?'),
      visual: () => dynSign(sign),
      answer: sign, answerLabel: meaning,
      choices: shuffle([[sign, de, en], ...others]).map(d => ({ label: L(ctx, d[1], d[2]), value: d[0] })),
      key: sign, review: `${sign === 'cresc' ? '<' : sign === 'decresc' ? '>' : sign} = ${meaning}`,
    };
  }

  // ---------- Tempo und Artikulation ----------
  const TERMS = [
    ['ritardando', 'rit.', 'langsamer werden', 'getting slower'],
    ['accelerando', 'accel.', 'schneller werden', 'getting faster'],
    ['legato', '', 'gebunden spielen', 'smooth and connected'],
    ['staccato', '', 'kurz, abgestoßen spielen', 'short and detached'],
  ];

  function tempo(ctx) {
    const [term, abbr, de, en] = pick(TERMS);
    const showPicture = (term === 'legato' || term === 'staccato') && Math.random() < 0.6;
    const meaning = L(ctx, de, en);
    if (showPicture) {
      return {
        prompt: L(ctx, 'Wie werden diese Noten gespielt?', 'How are these notes played?'),
        visual: () => Music.phrase([2, 3, 4, 5], term),
        answer: term, answerLabel: `${term} – ${meaning}`,
        choices: TERMS.map(t => ({ label: `${t[0]} – ${L(ctx, t[2], t[3])}`, value: t[0] })),
        key: `p${term}`, review: `${term} = ${meaning}`,
        after: () => Music.play([2, 3, 4, 5].map((st, i) => [st, i * 0.45, term === 'staccato' ? 0.15 : 0.5])),
      };
    }
    return {
      prompt: L(ctx, `Was bedeutet „${term}${abbr ? ` (${abbr})` : ''}“?`, `What does “${term}${abbr ? ` (${abbr})` : ''}” mean?`),
      answer: term, answerLabel: meaning,
      choices: shuffle(TERMS).map(t => ({ label: L(ctx, t[2], t[3]), value: t[0] })),
      key: term, review: `${term} = ${meaning}`,
    };
  }

  // ---------- Vorzeichen ----------
  // Stammton (Stufe 0 = c') → Namen mit ♯ und ♭ (nur gebräuchliche)
  const SHARP = { 0: ['cis', 'C sharp'], 1: ['dis', 'D sharp'], 3: ['fis', 'F sharp'], 4: ['gis', 'G sharp'], 5: ['ais', 'A sharp'] };
  const FLAT = { 1: ['des', 'D flat'], 2: ['es', 'E flat'], 4: ['ges', 'G flat'], 5: ['as', 'A flat'], 6: ['b', 'B flat'] };
  const BASE = { de: ['c', 'd', 'e', 'f', 'g', 'a', 'h'], en: ['C', 'D', 'E', 'F', 'G', 'A', 'B'] };
  const SEMI = [0, 2, 4, 5, 7, 9, 11];

  function vorzeichen(ctx) {
    if (Math.random() < 0.25) {
      // Was bewirkt das Zeichen?
      const acc = pick(['#', 'b', 'n']);
      const meanings = {
        '#': L(ctx, 'erhöht um einen Halbton', 'raises by a semitone'),
        b: L(ctx, 'erniedrigt um einen Halbton', 'lowers by a semitone'),
        n: L(ctx, 'hebt ein Vorzeichen auf', 'cancels a sharp or flat'),
        x: L(ctx, 'verlängert die Note', 'makes the note longer'),
      };
      const names = { '#': L(ctx, 'Kreuz ♯', 'sharp ♯'), b: L(ctx, 'B ♭', 'flat ♭'), n: L(ctx, 'Auflösungszeichen ♮', 'natural ♮') };
      return {
        prompt: L(ctx, `Was bewirkt das ${names[acc]}?`, `What does a ${names[acc]} do?`),
        answer: acc, answerLabel: meanings[acc],
        choices: shuffle(Object.entries(meanings)).map(([v, label]) => ({ label, value: v })),
        key: `m${acc}`, review: `${names[acc]}: ${meanings[acc]}`,
      };
    }
    const sharp = Math.random() < 0.5;
    const table = sharp ? SHARP : FLAT;
    const idx = Number(pick(Object.keys(table)));
    const octave = pick([0, 7]);
    const step = idx + octave;
    const lang = ctx.lang === 'de' ? 0 : 1;
    const name = table[idx][lang];
    // Verwechslungen: Stammton, anderes Vorzeichen am selben Ton, gleiches Vorzeichen am Nachbarton
    const opts = new Set([name, BASE[ctx.lang === 'de' ? 'de' : 'en'][idx]]);
    const other = (sharp ? FLAT : SHARP)[idx];
    if (other) opts.add(other[lang]);
    for (const k of shuffle(Object.keys(table))) { if (opts.size >= 4) break; opts.add(table[k][lang]); }
    const midi = 60 + 12 * (octave / 7) + SEMI[idx] + (sharp ? 1 : -1);
    return {
      prompt: L(ctx, 'Wie heißt diese Note?', 'What is this note called?'),
      visual: () => Music.staff([{ step, acc: sharp ? '#' : 'b' }]),
      answer: name, choices: shuffle([...opts]), key: `${step}${sharp}`,
      after: () => Music.play([[midi, 0, 0.9]], { midi: true }),
      review: `${BASE.de[idx]} + ${sharp ? '♯' : '♭'} = ${name}`,
    };
  }

  Quiz.register('musik', 'begriffe', {
    round: 10,
    speedBonus: { ms: 6000, points: 5 },
    modes: [
      { id: 'dynamik', icon: '🔊', points: 10, next: dynamik,
        title: { de: 'Dynamik', en: 'Dynamics' },
        desc: { de: 'pp, p, mp, mf, f, ff, crescendo …', en: 'pp, p, mp, mf, f, ff, crescendo …' } },
      { id: 'tempo', icon: '🐢', points: 10, next: tempo,
        title: { de: 'Tempo & Artikulation', en: 'Tempo & articulation' },
        desc: { de: 'ritardando, accelerando, legato, staccato', en: 'ritardando, accelerando, legato, staccato' } },
      { id: 'vorzeichen', icon: '♯', points: 15, next: vorzeichen,
        title: { de: 'Vorzeichen', en: 'Sharps & flats' },
        desc: { de: 'Kreuz, B und Auflösungszeichen: fis, es, b …', en: 'Sharps, flats and naturals' } },
      { id: 'mix', icon: '🎲', mix: true,
        title: { de: 'Gemischt', en: 'Mixed' },
        desc: { de: 'Alles durcheinander', en: 'Everything mixed' } },
    ],
    unmount: () => Music.stop(),
  });
})();
