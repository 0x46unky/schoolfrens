// Verzeichnis der Fächer und Unterprogramme.
// Ein Programm ohne registrierte Datei erscheint als Kachel „bald“.
const SF = {
  subjects: [
    {
      id: 'mathe', icon: '🔢',
      title: { de: 'Mathe', en: 'Maths' },
      desc: { de: 'Kopfrechnen, Einmaleins, Größen und mehr', en: 'Mental maths, times tables, units and more' },
      programs: [
        { id: 'kopfrechnen', icon: '🧮', title: { de: 'Kopfrechnen', en: 'Mental maths' },
          desc: { de: 'Plus, minus, mal und geteilt', en: 'Add, subtract, multiply, divide' } },
        { id: 'einmaleins', icon: '✖️', title: { de: 'Einmaleins', en: 'Times tables' },
          desc: { de: 'Klein, groß, geteilt und Quadratzahlen', en: 'Small, large, division and squares' } },
        { id: 'zahlen', icon: '🔟', title: { de: 'Große Zahlen', en: 'Large numbers' },
          desc: { de: 'Stellenwerte und Runden', en: 'Place value and rounding' } },
        { id: 'groessen', icon: '📏', title: { de: 'Größen umrechnen', en: 'Converting units' },
          desc: { de: 'Länge, Gewicht, Zeit, Geld', en: 'Length, weight, time, money' } },
        { id: 'brueche', icon: '🍕', title: { de: 'Brüche', en: 'Fractions' },
          desc: { de: 'Anteil, Bruchteil und Ganzes', en: 'Parts, fractions of amounts, the whole' } },
        { id: 'flaeche', icon: '🟩', title: { de: 'Umfang & Fläche', en: 'Perimeter & area' },
          desc: { de: 'Rechteck, Quadrat, zusammengesetzte Figuren', en: 'Rectangles, squares, composite shapes' } },
        { id: 'teiler', icon: '💎', title: { de: 'Teiler & Primzahlen', en: 'Divisors & primes' },
          desc: { de: 'Teilbarkeitsregeln, Primzahlen, Primfaktoren (Stoff ab Klasse 6)', en: 'Divisibility, primes, prime factors (from year 6)' } },
      ],
    },
    {
      id: 'deutsch', icon: '📝',
      title: { de: 'Deutsch', en: 'German' },
      desc: { de: 'Grammatik, Rechtschreibung und Texte', en: 'Grammar, spelling and texts' },
      programs: [
        { id: 'wortarten', icon: '🏷️', title: { de: 'Wortarten & Wörter', en: 'Word classes & words' },
          desc: { de: 'Nomen, Verb, Adjektiv …, Steigerung, Wortbildung', en: 'Nouns, verbs, adjectives …, comparison, word formation' } },
        { id: 'zeitformen', icon: '⏰', title: { de: 'Zeitformen', en: 'Tenses' },
          desc: { de: 'Präsens, Präteritum, Perfekt, Plusquamperfekt, Futur', en: 'Present, simple past, perfect, past perfect, future' } },
        { id: 'satz', icon: '🧱', title: { de: 'Satzglieder & Fälle', en: 'Parts of a sentence & cases' },
          desc: { de: 'Subjekt, Prädikat, Objekte, vier Fälle, Satzarten', en: 'Subject, predicate, objects, four cases, sentence types' } },
        { id: 'rechtschreibung', icon: '✍️', title: { de: 'Rechtschreibung & Komma', en: 'Spelling & commas' },
          desc: { de: 'das oder dass, s/ss/ß, Kommas, wörtliche Rede', en: '“das” or “dass”, s/ss/ß, commas, direct speech' } },
        { id: 'texte', icon: '📚', title: { de: 'Märchen, Fabel & Gedicht', en: 'Fairy tales, fables & poems' },
          desc: { de: 'Merkmale, Reimschema, sprachliche Bilder, Textfunktionen', en: 'Features, rhyme schemes, figures of speech, text functions' } },
      ],
    },
    {
      id: 'englisch', icon: '💬',
      title: { de: 'Englisch', en: 'English' },
      desc: { de: 'Vokabeln, Verben und mehr', en: 'Vocabulary, verbs and more' },
      programs: [
        { id: 'vokabeln', icon: '📖', title: { de: 'Vokabeln', en: 'Vocabulary' },
          desc: { de: 'Wörter lernen und abfragen', en: 'Learn and test words' } },
        { id: 'verben', icon: '🔁', title: { de: 'Unregelmäßige Verben', en: 'Irregular verbs' },
          desc: { de: 'go – went – gone (Stoff ab Klasse 6)', en: 'go – went – gone (from year 6)' } },
        { id: 'grammatik', icon: '✏️', title: { de: 'Grammatik', en: 'Grammar' },
          desc: { de: 'to be, simple present, present progressive, my/your, Tom’s', en: 'to be, simple present, present progressive, my/your, Tom’s' } },
      ],
    },
    {
      id: 'musik', icon: '🎵',
      title: { de: 'Musik', en: 'Music' },
      desc: { de: 'Noten, Intervalle und Rhythmus', en: 'Notes, intervals and rhythm' },
      programs: [
        { id: 'noten', icon: '🎼', title: { de: 'Noten lesen', en: 'Reading notes' },
          desc: { de: 'Noten im Violinschlüssel benennen', en: 'Name notes in the treble clef' } },
        { id: 'intervalle', icon: '👂', title: { de: 'Intervalle', en: 'Intervals' },
          desc: { de: 'Abstände zwischen Tönen hören und lesen', en: 'Hear and read the distance between notes' } },
        { id: 'notenwerte', icon: '🥁', title: { de: 'Notenwerte & Rhythmus', en: 'Note values & rhythm' },
          desc: { de: 'Ganze, Halbe, Viertel – Takte füllen', en: 'Whole, half, quarter – fill the bar' } },
        { id: 'begriffe', icon: '🔊', title: { de: 'Zeichen & Begriffe', en: 'Signs & terms' },
          desc: { de: 'Dynamik, Tempo, Artikulation, Vorzeichen', en: 'Dynamics, tempo, articulation, sharps & flats' } },
        { id: 'hoeren', icon: '😊', title: { de: 'Dur, Moll & Takt', en: 'Major, minor & metre' },
          desc: { de: 'Dur/Moll, Konsonanz/Dissonanz, Taktarten', en: 'Major/minor, consonance/dissonance, metre' } },
      ],
    },
    {
      id: 'biologie', icon: '🌱',
      title: { de: 'Biologie', en: 'Biology' },
      desc: { de: 'Tiere, Pflanzen und der menschliche Körper', en: 'Animals, plants and the human body' },
      programs: [
        { id: 'lebewesen', icon: '🔬', title: { de: 'Lebewesen & Zelle', en: 'Living things & cells' },
          desc: { de: 'Kennzeichen des Lebendigen, Zelle, Mikroskop', en: 'Signs of life, cells, the microscope' } },
        { id: 'wirbeltiere', icon: '🐟', title: { de: 'Wirbeltiere', en: 'Vertebrates' },
          desc: { de: 'Wirbeltierklassen, Merkmale, Nutztiere, Angepasstheit', en: 'Vertebrate classes, features, farm animals, adaptation' } },
        { id: 'pflanzen', icon: '🌻', title: { de: 'Pflanzen', en: 'Plants' },
          desc: { de: 'Pflanzenorgane, Blüte, Fotosynthese, Ausbreitung', en: 'Plant organs, flowers, photosynthesis, seed dispersal' } },
        { id: 'ernaehrung', icon: '🍎', title: { de: 'Ernährung & Verdauung', en: 'Nutrition & digestion' },
          desc: { de: 'Nährstoffe, Nachweise, Verdauungsorgane', en: 'Nutrients, food tests, digestive organs' } },
        { id: 'koerper', icon: '🦴', title: { de: 'Atmung, Blut & Bewegung', en: 'Breathing, blood & movement' },
          desc: { de: 'Lunge, Herz, Blut, Skelett und Muskeln (Stoff ab Klasse 6)', en: 'Lungs, heart, blood, skeleton and muscles (from year 6)' } },
      ],
    },
    {
      id: 'religion', icon: '🕊️',
      title: { de: 'Religion', en: 'Religious education' },
      desc: { de: 'Bibel, Jesus, Feste und Weltreligionen', en: 'The Bible, Jesus, festivals and world religions' },
      programs: [
        { id: 'bibel', icon: '📜', title: { de: 'Bibel', en: 'The Bible' },
          desc: { de: 'Altes und Neues Testament, Bibelstellen, Personen', en: 'Old and New Testament, Bible references, people' } },
        { id: 'jesus', icon: '✝️', title: { de: 'Jesus und seine Zeit', en: 'Jesus and his time' },
          desc: { de: 'Stationen, Orte und Menschen zur Zeit Jesu', en: 'Stages of his life, places and people of his time' } },
        { id: 'feste', icon: '🗓️', title: { de: 'Feste & Kirchenjahr', en: 'Festivals & the church year' },
          desc: { de: 'Christliche, jüdische und muslimische Feste', en: 'Christian, Jewish and Muslim festivals' } },
        { id: 'religionen', icon: '🤝', title: { de: 'Judentum, Christentum, Islam', en: 'Judaism, Christianity, Islam' },
          desc: { de: 'Gotteshäuser, Heilige Schriften, Symbole, Abraham', en: 'Places of worship, scriptures, symbols, Abraham' } },
        { id: 'kirche', icon: '⛪', title: { de: 'Kirche & Konfessionen', en: 'Church & denominations' },
          desc: { de: 'Kirchenraum, katholisch und evangelisch, Anfänge der Kirche (Stoff ab Klasse 6)', en: 'Inside a church, Catholic and Protestant, the early church (from year 6)' } },
      ],
    },
  ],

  // Registrierte Programme: 'fach/id' → { mount(el, ctx), unmount() }
  modules: {},

  register(subjectId, programId, module) {
    if (!this.program(subjectId, programId)) {
      console.warn(`SF.register: ${subjectId}/${programId} fehlt in subjects.js`);
    }
    this.modules[`${subjectId}/${programId}`] = module;
  },

  subject(id) { return this.subjects.find(s => s.id === id) || null; },
  program(subjectId, programId) {
    const s = this.subject(subjectId);
    return (s && s.programs.find(p => p.id === programId)) || null;
  },
  module(subjectId, programId) { return this.modules[`${subjectId}/${programId}`] || null; },
};
