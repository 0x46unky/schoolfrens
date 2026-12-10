// Grundwortschatz Englisch Klasse 5, nach Themen.
// Format: 'englisch|Alternative = deutsch|Alternative'. Die erste Form wird angezeigt, alle zählen als richtig.
const VOCAB = {
  family: {
    title: { de: 'Familie', en: 'Family' },
    words: [
      'mother|mum|mom = die Mutter|Mutter', 'father|dad = der Vater|Vater', 'sister = die Schwester|Schwester',
      'brother = der Bruder|Bruder', 'grandma|grandmother = die Oma|Oma|Großmutter', 'grandpa|grandfather = der Opa|Opa|Großvater',
      'parents = die Eltern|Eltern', 'aunt = die Tante|Tante', 'uncle = der Onkel|Onkel', 'cousin = der Cousin|die Cousine|Cousin|Cousine',
      'baby = das Baby|Baby', 'family = die Familie|Familie', 'friend = der Freund|die Freundin|Freund|Freundin',
      'son = der Sohn|Sohn', 'daughter = die Tochter|Tochter', 'twins = die Zwillinge|Zwillinge',
    ],
  },
  school: {
    title: { de: 'Schule', en: 'School' },
    words: [
      'school = die Schule|Schule', 'teacher = der Lehrer|die Lehrerin|Lehrer|Lehrerin', 'pupil|student = der Schüler|die Schülerin|Schüler|Schülerin',
      'classroom = das Klassenzimmer|Klassenzimmer', 'pencil = der Bleistift|Bleistift', 'pen = der Kugelschreiber|der Kuli|Kuli|Kugelschreiber',
      'ruler = das Lineal|Lineal', 'rubber|eraser = der Radiergummi|Radiergummi', 'book = das Buch|Buch', 'exercise book = das Heft|Heft',
      'school bag = die Schultasche|Schultasche|Schulranzen', 'board = die Tafel|Tafel', 'desk = der Schreibtisch|der Tisch|Schreibtisch|Tisch',
      'homework = die Hausaufgaben|Hausaufgaben', 'lesson = die Unterrichtsstunde|Stunde|Unterrichtsstunde', 'break = die Pause|Pause',
      'timetable = der Stundenplan|Stundenplan', 'subject = das Schulfach|Fach|Schulfach', 'test = die Klassenarbeit|der Test|Test|Klassenarbeit',
    ],
  },
  colours: {
    title: { de: 'Farben', en: 'Colours' },
    words: [
      'red = rot', 'blue = blau', 'green = grün', 'yellow = gelb', 'black = schwarz', 'white = weiß',
      'orange = orange', 'pink = rosa|pink', 'purple = lila|violett', 'brown = braun', 'grey|gray = grau',
    ],
  },
  animals: {
    title: { de: 'Tiere', en: 'Animals' },
    words: [
      'dog = der Hund|Hund', 'cat = die Katze|Katze', 'horse = das Pferd|Pferd', 'bird = der Vogel|Vogel', 'fish = der Fisch|Fisch',
      'mouse = die Maus|Maus', 'rabbit = das Kaninchen|der Hase|Kaninchen|Hase', 'cow = die Kuh|Kuh', 'pig = das Schwein|Schwein',
      'sheep = das Schaf|Schaf', 'duck = die Ente|Ente', 'chicken = das Huhn|Huhn', 'guinea pig = das Meerschweinchen|Meerschweinchen',
      'snake = die Schlange|Schlange', 'elephant = der Elefant|Elefant', 'tiger = der Tiger|Tiger', 'monkey = der Affe|Affe', 'pet = das Haustier|Haustier',
    ],
  },
  food: {
    title: { de: 'Essen & Trinken', en: 'Food & drink' },
    words: [
      'bread = das Brot|Brot', 'apple = der Apfel|Apfel', 'banana = die Banane|Banane', 'milk = die Milch|Milch', 'water = das Wasser|Wasser',
      'cheese = der Käse|Käse', 'egg = das Ei|Ei', 'sandwich = das Sandwich|das belegte Brot|Sandwich', 'chips = die Pommes|Pommes|Pommes frites',
      'crisps = die Chips|Chips', 'juice = der Saft|Saft', 'tea = der Tee|Tee', 'breakfast = das Frühstück|Frühstück', 'lunch = das Mittagessen|Mittagessen',
      'dinner = das Abendessen|Abendessen', 'cake = der Kuchen|Kuchen', 'sweets = die Süßigkeiten|Süßigkeiten', 'potato = die Kartoffel|Kartoffel',
      'meat = das Fleisch|Fleisch', 'vegetables = das Gemüse|Gemüse',
    ],
  },
  home: {
    title: { de: 'Zuhause', en: 'Home' },
    words: [
      'house = das Haus|Haus', 'flat = die Wohnung|Wohnung', 'room = das Zimmer|Zimmer', 'kitchen = die Küche|Küche', 'bathroom = das Badezimmer|Badezimmer|Bad',
      'bedroom = das Schlafzimmer|Schlafzimmer', 'living room = das Wohnzimmer|Wohnzimmer', 'garden = der Garten|Garten', 'door = die Tür|Tür',
      'window = das Fenster|Fenster', 'table = der Tisch|Tisch', 'chair = der Stuhl|Stuhl', 'bed = das Bett|Bett', 'cupboard = der Schrank|Schrank',
      'stairs = die Treppe|Treppe', 'lamp = die Lampe|Lampe',
    ],
  },
  body: {
    title: { de: 'Körper & Kleidung', en: 'Body & clothes' },
    words: [
      'head = der Kopf|Kopf', 'hand = die Hand|Hand', 'arm = der Arm|Arm', 'leg = das Bein|Bein', 'foot = der Fuß|Fuß', 'eye = das Auge|Auge',
      'ear = das Ohr|Ohr', 'nose = die Nase|Nase', 'mouth = der Mund|Mund', 'hair = die Haare|das Haar|Haare|Haar', 'face = das Gesicht|Gesicht',
      'shirt = das Hemd|Hemd', 'T-shirt = das T-Shirt|T-Shirt', 'trousers = die Hose|Hose', 'jeans = die Jeans|Jeans', 'shoes = die Schuhe|Schuhe',
      'jacket = die Jacke|Jacke', 'dress = das Kleid|Kleid', 'skirt = der Rock|Rock', 'cap = die Mütze|die Kappe|Mütze|Kappe',
    ],
  },
  time: {
    title: { de: 'Tage & Zeit', en: 'Days & time' },
    words: [
      'Monday = Montag', 'Tuesday = Dienstag', 'Wednesday = Mittwoch', 'Thursday = Donnerstag', 'Friday = Freitag', 'Saturday = Samstag|Sonnabend',
      'Sunday = Sonntag', 'week = die Woche|Woche', 'weekend = das Wochenende|Wochenende', 'today = heute', 'tomorrow = morgen', 'yesterday = gestern',
      'morning = der Morgen|Morgen|Vormittag', 'afternoon = der Nachmittag|Nachmittag', 'evening = der Abend|Abend', 'night = die Nacht|Nacht',
      'birthday = der Geburtstag|Geburtstag', 'month = der Monat|Monat', 'year = das Jahr|Jahr', 'clock = die Uhr|Uhr',
      'January = Januar', 'February = Februar', 'March = März', 'April = April', 'May = Mai', 'June = Juni', 'July = Juli',
      'August = August', 'September = September', 'October = Oktober', 'November = November', 'December = Dezember',
      'o\'clock = Uhr (volle Stunde)|Uhr', 'half past = halb (nach)|halb', 'quarter past = Viertel nach', 'quarter to = Viertel vor',
    ],
  },
  numbers: {
    title: { de: 'Zahlen', en: 'Numbers' },
    words: [
      'one = eins', 'two = zwei', 'three = drei', 'four = vier', 'five = fünf', 'six = sechs', 'seven = sieben', 'eight = acht',
      'nine = neun', 'ten = zehn', 'eleven = elf', 'twelve = zwölf', 'thirteen = dreizehn', 'fifteen = fünfzehn', 'twenty = zwanzig',
      'thirty = dreißig', 'forty = vierzig', 'fifty = fünfzig', 'a hundred|one hundred = hundert|einhundert', 'first = erste|erster|erstes',
      'second = zweite|zweiter|zweites', 'third = dritte|dritter|drittes',
    ],
  },
  routine: {
    title: { de: 'Tagesablauf', en: 'Daily routine' },
    words: [
      'to get up = aufstehen', 'to wake up = aufwachen', 'to have a shower = duschen', 'to brush your teeth = die Zähne putzen|Zähne putzen',
      'to get dressed = sich anziehen|anziehen', 'to have breakfast = frühstücken', 'to go to school = zur Schule gehen',
      'to have lunch = zu Mittag essen', 'to do homework = Hausaufgaben machen', 'to meet friends = Freunde treffen',
      'to have dinner = zu Abend essen', 'to go to bed = ins Bett gehen|schlafen gehen', 'always = immer', 'usually = normalerweise|meistens',
      'often = oft', 'sometimes = manchmal', 'never = nie|niemals',
    ],
  },
  hobbies: {
    title: { de: 'Hobbys & Verben', en: 'Hobbies & verbs' },
    words: [
      'to play = spielen', 'to read = lesen', 'to write = schreiben', 'to swim = schwimmen', 'to run = rennen|laufen', 'to sing = singen',
      'to dance = tanzen', 'to ride = reiten|fahren', 'to watch TV = fernsehen', 'to listen = zuhören|hören', 'to help = helfen',
      'to like = mögen', 'to live = wohnen|leben', 'to eat = essen', 'to drink = trinken', 'to go = gehen', 'to come = kommen',
      'to sleep = schlafen', 'to buy = kaufen', 'to cook = kochen', 'football = der Fußball|Fußball', 'music = die Musik|Musik',
    ],
  },
};
