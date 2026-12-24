'use strict';
/* =========================================================
   KEYFEVER – Sprachen (Deutsch, English, Français, Español)
   Neue Sprache: Block kopieren, Texte übersetzen, in LANG_ORDER eintragen.
   ========================================================= */
const LANG_ORDER = ['de', 'en', 'fr', 'es'];

const LANGS = {
/* ------------------------------------------------------------------ DEUTSCH */
de: {
  name: 'Deutsch', locale: 'de-DE',
  ui: {
    tag: 'Tippen im Takt – werde zum Tasten-Rockstar! 🎸⌨️',
    namePh: 'Dein Name', proNewTitle: 'Alle Level sind sofort offen', proNew: '🚀 Profi', newPlayer: '+ Neuer Spieler',
    lang: '🌐 Sprache',
    diff0: '🐢 Leicht', diff1: '🐇 Mittel', diff2: '🐆 Schwer', diffN: ['Leicht', 'Mittel', 'Schwer'],
    proMode: '🚀 Profi-Modus', proModeTitle: 'Alle Level sind sofort offen – für Erwachsene und alle, die schon tippen können',
    kbTitle: 'Wird automatisch vom System übernommen. Ändert ihr das Tastaturlayout, passt sich das Spiel sofort an.',
    practice: 'Übungsmodus', practiceTitle: 'Die Tasten bleiben an der Linie stehen, bis du sie triffst',
    help: 'Die Tasten fliegen in der Bahn des richtigen Fingers heran. Drück sie, wenn sie die Linie berühren. <b>Enter</b> zündet den Turbo, <b>Esc</b> pausiert.',
    bCalib: '🎧 Takt einstellen', bWords: '✏️ Unsere Wörter', bKeys: '⌨️ Meine Tasten', bSwitch: '👤 Spieler wechseln',
    calibTitle: '🎧 Takt einstellen', calibTip: 'Drück die <b>Leertaste</b> immer genau dann, wenn du den Klick hörst. Es kommen 14 Klicks.',
    start: 'Start', back: 'Zurück',
    pause: '⏸ Pause', resume: '▶ Weiter', restart: '🔁 Neu starten', toMap: '🗺️ Zur Karte',
    again: '🔁 Nochmal', next: 'Weiter ▶', map: '🗺️ Karte',
    wordsTitle: '✏️ Unsere Wörter',
    wordsTip: 'Schreibt eure eigenen Wörter hier rein, eins pro Zeile oder mit Komma getrennt: Namen, Haustiere, Lieblingsessen, Witzwörter … Sie bekommen ein eigenes Level und tauchen auch in den anderen Wörter-Levels öfter auf.',
    wordsPh: 'Mama\nPapa\nPizza\nFußball\nOma Gisela', save: '💾 Speichern',
    keysTitle: '⌨️ Meine Tasten', keysTip: 'Grün = sicher, Gelb = geht so, Rot = da hakt es noch. Das Spiel schickt dir schwache Tasten automatisch öfter.',
    space: 'Leertaste', SPACE: 'LEERTASTE', thumb: 'Daumen',
    shiftR: '  +  rechte ⇧ (kleiner Finger)', shiftL: '  +  linke ⇧ (kleiner Finger)',
    ownLayout: 'Eigenes Layout', kbToast: '⌨️ Tastatur: ',
    perfect: 'PERFEKT!', good: 'GUT', ok: 'OK', missed: 'VERPASST', wrong: 'FALSCH: ',
    turboReady: 'TURBO BEREIT – ENTER!', turboOn: '🔥 TURBO x2 🔥',
    combo: ' Combo', hits: 'Treffer', ready: 'Bereit?', go: 'LOS!',
    practiceBanner: '🧘 ÜBUNGSMODUS – die Tasten warten auf dich',
    caps: '⇪ Feststelltaste ist an! Bitte ausschalten.',
    bMoreStars: '⭐ Mehr Sterne als je zuvor!', bRecord: '🏆 Neuer Rekord!',
    bFaster: '🚀 Super! Nächstes Mal ist das Tempo {n}%', bSlower: '🐢 Nächstes Mal etwas langsamer ({n}%)', bCombo: '🔥 {n}er Combo!',
    rFailed: '💡 Die Bühne ist dunkel …', rPractice: '🧘 Übung geschafft!', rStars: ['Fast!', 'Geschafft!', 'Stark!', 'Rockstar!'],
    failedTip: 'Die Energie ist leer. Keine Sorge: Auf „Leicht“ kann man nicht verlieren!', practiceNoStars: 'Im Übungsmodus gibt es keine Sterne.',
    sPoints: 'Punkte', sHits: 'Treffer', sCpm: 'Anschläge / Minute', sCombo: 'Beste Combo', sPgo: 'Perfekt / Gut / OK', sMissWrong: 'Verpasst + Falsch', sAvg: 'Ø daneben',
    inSong: 'In diesem Lied', overall: 'Insgesamt',
    noData: 'Noch keine Daten – spiel ein paar Lieder!', allGood: '{p} saßen alle Tasten. Wahnsinn! 🤩',
    weak: '{p} hakt es noch bei: {list} – die kommen jetzt öfter dran.',
    calCurrent: 'Aktuelle Verschiebung: <b>{n} ms</b>', calListen: 'Hör genau hin …', calHits: 'Treffer: {n}',
    calDone: 'Fertig! Verschiebung: <b>{n} ms</b> – das Spiel gleicht das jetzt aus.', calFew: 'Zu wenige Treffer – versuch es nochmal!',
    del: 'Löschen', delConfirm: 'Spieler „{name}“ mit allen Sternen löschen?', proBadge: '🚀 PROFI', firstPlayer: 'Leg zuerst einen Spieler an 👇',
    customTitle: '⭐ Unsere Wörter', customEmpty: 'Noch leer – tippen zum Eintragen', customN: '{n} eigene Wörter', customHint: 'Namen, Haustiere, Lieblingsessen …',
    tempo: 'Tempo', saved: '✔ {n} Wörter gespeichert.', dropped: ' Weggelassen, weil Zeichen nicht auf der Tastatur sind: {list}',
    privacy: 'Datenschutz',
    bHands: "✋ Fingerhaltung",
    handsTitle: "✋ So liegen deine Finger",
    handsTips: "<li>Leg die Zeigefinger auf <b>F</b> und <b>J</b> – dort fühlst du kleine Huckel.</li><li>Die anderen Finger liegen daneben auf der mittleren Reihe. Das ist ihre <b>Heimat</b>.</li><li>Jede Farbe gehört zu einem Finger. Die Tasten fliegen in der Bahn dieses Fingers heran.</li><li>Die Daumen ruhen auf der <b>Leertaste</b>.</li><li>Nach jedem Tastendruck kehrt der Finger nach Hause zurück.</li>",
    handsGo: "Los geht's! ▶",
    backup: "💾 Spielstände sichern",
    restore: "📂 Spielstände laden",
    restoreConfirm: "{n} Spieler aus der Datei übernehmen? Vorhandene Spieler bleiben erhalten, bei gleichen Spielern gewinnt der Stand mit mehr Sternen.",
    restoreOk: "✔ {n} Spieler geladen.",
    restoreBad: "Diese Datei ist kein Keyfever-Spielstand.",
    proHead: "🚀 Profi-Level",
  },
  fingers: ['linker kleiner Finger', 'linker Ringfinger', 'linker Mittelfinger', 'linker Zeigefinger', 'rechter Zeigefinger', 'rechter Mittelfinger', 'rechter Ringfinger', 'rechter kleiner Finger'],
  layouts: { de: 'Deutsch (QWERTZ)', ch: 'Schweiz (QWERTZ)', us: 'Englisch (US, QWERTY)', uk: 'Englisch (UK, QWERTY)', fr: 'Französisch (AZERTY)', es: 'Spanisch (QWERTY)' },
  stages: {
    'erste-schritte': ['Erste Schritte: F und J', 'Nur zwei Tasten – die mit den kleinen Huckeln. Ganz gemütlich!'],
    'grund-links': ['Linke Hand Heimat', 'Die linke Hand auf der Grundreihe'],
    'grund-rechts': ['Rechte Hand Heimat', 'Die rechte Hand auf der Grundreihe, dazu die Leertaste'],
    'grundreihe': ['Die ganze Grundreihe', 'Beide Hände und die Mitte, erste Wörter'],
    'oben': ['Ab nach oben', 'Die obere Reihe kommt dazu'],
    'oben-woerter': ['Wörter-Disco', 'Wörter aus Grundreihe und oberer Reihe', 'Wörter'],
    'unten': ['Ab nach unten', 'Die untere Reihe kommt dazu'],
    'alle': ['Alle Buchstaben', 'Tierisch viele Wörter', 'A–Z Wörter'],
    'gross': ['Große Buchstaben', 'Namenwörter mit der Umschalttaste', '⇧ + A–Z'],
    'umlaute': ['Ä Ö Ü ß', 'Bär, Käse, Fuß und Möwe', 'Ä Ö Ü ß', 'äöüß'],
    'saetze': ['Satzzeichen-Show', 'Ganze Sätze mit Komma, Punkt, ! und ?', ', . ! ?'],
    'zahlen': ['Zahlen-Rap', 'Die Zahlenreihe ganz oben', '1 2 3 … 0'],
    'boss': ['Endboss: Tastenkönig', 'Alles gemischt – schaffst du es?', '👑 Alles'],
    'profi-zeichen': ["Sonderzeichen-Sturm", "# % & ( ) + = / – alles, was Profis brauchen", "# % & ( ) + = /"],
    'profi-lang': ["Wortriesen", "Lange Wörter ohne Pause", "XXL"],
    'profi-zunge': ["Zungenbrecher", "Fischers Fritz und seine Freunde", "👅"],
    'profi-sprint': ["Tempo-Sprint", "Sätze und Wörter im Höllentempo", "⚡ 120 BPM"],
    'meister': ["Großmeister", "Das allerletzte Level – alles, schnell und gemischt", "👑👑"],
    'eigene': ['⭐ Unsere Wörter', 'Eure eigenen Familienwörter'],
  },
  nouns: `Hund Katze Maus Haus Baum Ball Auto Bus Zug Boot Fisch Vogel Pferd Kuh Schaf Ziege Huhn Ente Gans Hase Igel Fuchs Wolf Bär Löwe Tiger Affe Zebra
Giraffe Elefant Krokodil Pinguin Eule Biene Ameise Käfer Spinne Schnecke Frosch Wal Hai Krake Robbe Möwe Apfel Birne Banane Kirsche Erdbeere Melone Traube
Zitrone Brot Käse Butter Milch Saft Wasser Tee Kakao Pizza Nudel Suppe Kuchen Keks Eis Torte Honig Zucker Salz Ei Wurst Mond Sonne Stern Himmel Wolke Regen
Schnee Wind Sturm Blitz Meer See Fluss Berg Wald Wiese Blume Rose Gras Stein Sand Insel Strand Welle Schiff Rakete Planet Drache Ritter Burg König Königin
Prinz Hexe Zauber Pirat Schatz Karte Roboter Monster Gitarre Trommel Musik Lied Tanz Party Spiel Würfel Puzzle Buch Heft Stift Tisch Stuhl Bett Lampe Tür
Fenster Dach Garten Schule Freund Oma Opa Mama Papa Bruder Schwester Baby Kind Name Hand Fuß Kopf Nase Ohr Auge Mund Zahn Haar Bein Arm Herz Jacke Hose
Schuh Mütze Schal Kleid Fahrrad Roller Ferien Winter Sommer Herbst Frühling Morgen Abend Nacht Tag Woche Jahr Uhr Zeit Straße Stadt Dorf Land Welt Feuer
Licht Farbe Ziel Sieg Punkt Tor Fußball Kino Zoo Pony Lama Koala Panda Delfin Qualle Quiz Quark Yeti Taxi Box Salat Pfeil Seil Ufo Lego Tasse Teller
Gabel Löffel Messer Küche Höhle Brücke Schlüssel Blüte Kröte Süßigkeit Grüße Füße Bälle Mäuse Häuser Bäume Zähne Hühner Äpfel Flöte Möhre Gemüse Müll Öl Ärger Übung`,
  other: `und oder aber ich du er sie es wir ihr ja nein gut toll super klein groß alt neu rot blau grün gelb lila rosa bunt schnell langsam laut leise hell
dunkel warm kalt heiß nass lustig müde froh lieb wild leicht schwer hoch tief weit nah oben unten links rechts hier dort heute immer nie oft gern viel mehr alle
jeder spielen laufen rennen springen tanzen singen lachen malen lesen schreiben tippen essen trinken schlafen fliegen schwimmen bauen kochen backen suchen
finden geben nehmen sehen hören rufen helfen kommen gehen fahren wollen können haben sein machen sagen fragen denken wissen lernen zählen drücken halten
fallen der die das ein eine mit für auf aus bei zu von nach los weg süß böse schön müssen später früh fröhlich frisch spät`,
  proper: `Berlin Hamburg München Köln Wien Zürich Europa Afrika Asien Amerika Erde Mars Jupiter Saturn Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag
Emma Mia Hannah Lina Leon Paul Ben Noah Finn Elias Lea Max`,
  home: 'da das dass ja als all fall falls hals glas saal salsa jagd kahl lag gas skala alaska fad öl hall lass gaga',
  sentences: ['Hallo, Oma!', 'Wo ist der Hund?', 'Ich mag Eis.', 'Der Ball ist rot.', 'Komm, wir spielen!', 'Bist du da?', 'Super, danke!',
    'Achtung, fertig, los!', 'Wer bist du?', 'Das ist toll!', 'Halt, Stopp!', 'Wo ist mein Stift?', 'Die Katze schläft.', 'Heute ist Sonntag.',
    'Ich kann tippen!', 'Wir sind Rockstars!', 'Pizza oder Nudeln?', 'Der Hai hat Hunger.', 'Oma backt Kuchen.', 'Ab in die Schule!', 'Was ist das?',
    'Viel Spaß!', 'Gute Nacht, Mond.', 'Ein Drache fliegt.', 'Mein Fisch kann schwimmen.', 'Ja, ich will!'],
  nums: ['1 2 3', '4 5 6', '7 8 9', '10 20 30', '42', '100', '2026', '3 Bären', '7 Zwerge', '12 Uhr', '5 Äpfel', '8 Beine', '365 Tage', '0 Fehler!',
    '11 Freunde', '24 Stunden', '60 Minuten', '1 Hund, 2 Katzen', '4 Jahreszeiten', '6 Würfel', '50 Punkte', '9 8 7', '13 Kekse', '99 Sterne'],
  long: "Geburtstagskuchen Fußballplatz Regenbogen Schokoladeneis Weihnachtsbaum Kinderzimmer Sandkastenschaufel Feuerwehrauto Schmetterling Klassenzimmer Gummibärchen Schneeballschlacht Taschenlampe Erdbeermarmelade Schatzkarte Zauberstab Achterbahn Kuscheltier Hausaufgaben Sonnenblume Piratenschiff Astronautenhelm Dinosaurier Wasserrutsche Lieblingslied Ritterburg Zahnbürste Tastenkönig",
  twisters: ["Fischers Fritz fischt frische Fische.", "Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.", "Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.", "Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten.", "Esel essen Nesseln nicht, Nesseln essen Esel nicht.", "Hinter Hermanns Haus hängen hundert Hemden raus.", "Kleine Kinder können keine kleinen Kirschkerne knacken.", "Zehn zahme Ziegen zogen zehn Zentner Zucker zum Zoo.", "Wenn Fliegen hinter Fliegen fliegen, fliegen Fliegen Fliegen nach."],
},

/* ------------------------------------------------------------------ ENGLISH */
en: {
  name: 'English', locale: 'en-GB',
  ui: {
    tag: 'Type to the beat – become a keyboard rock star! 🎸⌨️',
    namePh: 'Your name', proNewTitle: 'All levels are unlocked right away', proNew: '🚀 Pro', newPlayer: '+ New player',
    lang: '🌐 Language',
    diff0: '🐢 Easy', diff1: '🐇 Medium', diff2: '🐆 Hard', diffN: ['Easy', 'Medium', 'Hard'],
    proMode: '🚀 Pro mode', proModeTitle: 'All levels are unlocked right away – for grown-ups and anyone who can already type',
    kbTitle: 'Taken from your system automatically. If you switch keyboard layout, the game adapts instantly.',
    practice: 'Practice mode', practiceTitle: 'Keys wait at the line until you hit them',
    help: 'Keys fly towards you in the lane of the right finger. Press them when they touch the line. <b>Enter</b> fires the turbo, <b>Esc</b> pauses.',
    bCalib: '🎧 Adjust timing', bWords: '✏️ Our words', bKeys: '⌨️ My keys', bSwitch: '👤 Switch player',
    calibTitle: '🎧 Adjust timing', calibTip: 'Press the <b>space bar</b> exactly when you hear the click. There are 14 clicks.',
    start: 'Start', back: 'Back',
    pause: '⏸ Paused', resume: '▶ Continue', restart: '🔁 Restart', toMap: '🗺️ Back to map',
    again: '🔁 Again', next: 'Next ▶', map: '🗺️ Map',
    wordsTitle: '✏️ Our words',
    wordsTip: 'Type your own words here, one per line or separated by commas: names, pets, favourite food, silly words … They get their own level and show up more often in the other word levels.',
    wordsPh: 'Mum\nDad\nPizza\nFootball\nGrandma Rose', save: '💾 Save',
    keysTitle: '⌨️ My keys', keysTip: 'Green = solid, yellow = getting there, red = needs practice. The game automatically sends you weak keys more often.',
    space: 'Space', SPACE: 'SPACE', thumb: 'thumb',
    shiftR: '  +  right ⇧ (little finger)', shiftL: '  +  left ⇧ (little finger)',
    ownLayout: 'Custom layout', kbToast: '⌨️ Keyboard: ',
    perfect: 'PERFECT!', good: 'GOOD', ok: 'OK', missed: 'MISSED', wrong: 'WRONG: ',
    turboReady: 'TURBO READY – ENTER!', turboOn: '🔥 TURBO x2 🔥',
    combo: ' combo', hits: 'accuracy', ready: 'Ready?', go: 'GO!',
    practiceBanner: '🧘 PRACTICE MODE – the keys wait for you',
    caps: '⇪ Caps Lock is on! Please turn it off.',
    bMoreStars: '⭐ More stars than ever!', bRecord: '🏆 New high score!',
    bFaster: '🚀 Great! Next time the tempo is {n}%', bSlower: '🐢 A little slower next time ({n}%)', bCombo: '🔥 {n} combo!',
    rFailed: '💡 The stage went dark …', rPractice: '🧘 Practice done!', rStars: ['Almost!', 'Done!', 'Awesome!', 'Rock star!'],
    failedTip: 'Your energy ran out. Don’t worry: on “Easy” you can’t lose!', practiceNoStars: 'There are no stars in practice mode.',
    sPoints: 'Points', sHits: 'Accuracy', sCpm: 'Keys / minute', sCombo: 'Best combo', sPgo: 'Perfect / Good / OK', sMissWrong: 'Missed + wrong', sAvg: 'Avg. offset',
    inSong: 'In this song', overall: 'Overall',
    noData: 'No data yet – play a few songs!', allGood: '{p} you nailed every key. Amazing! 🤩',
    weak: '{p} these keys still need work: {list} – they’ll come up more often now.',
    calCurrent: 'Current offset: <b>{n} ms</b>', calListen: 'Listen carefully …', calHits: 'Taps: {n}',
    calDone: 'Done! Offset: <b>{n} ms</b> – the game will compensate for it now.', calFew: 'Not enough taps – try again!',
    del: 'Delete', delConfirm: 'Delete player “{name}” and all their stars?', proBadge: '🚀 PRO', firstPlayer: 'Create a player first 👇',
    customTitle: '⭐ Our words', customEmpty: 'Empty – click to add words', customN: '{n} own words', customHint: 'Names, pets, favourite food …',
    tempo: 'Tempo', saved: '✔ {n} words saved.', dropped: ' Left out because some characters aren’t on the keyboard: {list}',
    privacy: 'Privacy',
    bHands: "✋ Finger position",
    handsTitle: "✋ Where your fingers go",
    handsTips: "<li>Put your index fingers on <b>F</b> and <b>J</b> – you can feel little bumps there.</li><li>The other fingers rest next to them on the middle row. That’s their <b>home</b>.</li><li>Every colour belongs to one finger. Keys fly in along that finger’s lane.</li><li>Your thumbs rest on the <b>space bar</b>.</li><li>After every key press, the finger goes back home.</li>",
    handsGo: "Let's go! ▶",
    backup: "💾 Save progress",
    restore: "📂 Load progress",
    restoreConfirm: "Add {n} players from this file? Existing players are kept; for the same player, the save with more stars wins.",
    restoreOk: "✔ {n} players loaded.",
    restoreBad: "This file isn’t a Keyfever save.",
    proHead: "🚀 Pro levels",
  },
  fingers: ['left little finger', 'left ring finger', 'left middle finger', 'left index finger', 'right index finger', 'right middle finger', 'right ring finger', 'right little finger'],
  layouts: { de: 'German (QWERTZ)', ch: 'Swiss (QWERTZ)', us: 'English (US, QWERTY)', uk: 'English (UK, QWERTY)', fr: 'French (AZERTY)', es: 'Spanish (QWERTY)' },
  stages: {
    'erste-schritte': ['First steps: F and J', 'Just two keys – the ones with the little bumps. Nice and easy!'],
    'grund-links': ['Left hand home', 'Your left hand on the home row'],
    'grund-rechts': ['Right hand home', 'Your right hand on the home row, plus the space bar'],
    'grundreihe': ['The whole home row', 'Both hands and the middle keys, first words'],
    'oben': ['Up we go', 'Adding the top row'],
    'oben-woerter': ['Word disco', 'Words from the home and top rows', 'Words'],
    'unten': ['Down we go', 'Adding the bottom row'],
    'alle': ['All the letters', 'Lots and lots of words', 'A–Z words'],
    'gross': ['Capital letters', 'Names and places with Shift', '⇧ + A–Z'],
    'umlaute': ['Tricky letters', 'Q, X, Z and J: quiz, fox, zebra, jam', 'Q X Z J', 'qxzj'],
    'saetze': ['Punctuation show', 'Whole sentences with comma, full stop, ! and ?', ', . ! ?'],
    'zahlen': ['Number rap', 'The number row at the very top', '1 2 3 … 0'],
    'boss': ['Final boss: Key King', 'Everything mixed – can you do it?', '👑 Everything'],
    'profi-zeichen': ["Symbol storm", "@ # % & ( ) + = / – everything the pros need", "# % & ( ) + = /"],
    'profi-lang': ["Word giants", "Long words, no breaks", "XXL"],
    'profi-zunge': ["Tongue twisters", "Peter Piper and friends", "👅"],
    'profi-sprint': ["Speed sprint", "Sentences and words at breakneck tempo", "⚡ 120 BPM"],
    'meister': ["Grandmaster", "The very last level – everything, fast and mixed", "👑👑"],
    'eigene': ['⭐ Our words', 'Your own family words'],
  },
  nouns: `dog cat mouse house tree ball car bus train boat fish bird horse cow sheep goat hen duck goose rabbit hedgehog fox wolf bear lion tiger monkey zebra
giraffe elephant crocodile penguin owl bee ant beetle spider snail frog whale shark octopus seal seagull apple pear banana cherry strawberry melon grape
lemon bread cheese butter milk juice water tea cocoa pizza noodle soup cake cookie popcorn pie honey sugar salt egg sausage moon sun star sky cloud rain
snow wind storm thunder sea lake river mountain forest meadow flower rose grass stone sand island beach wave ship rocket planet dragon knight castle king queen
prince witch magic pirate treasure map robot monster guitar drum music song dance party game dice puzzle book pencil table chair bed lamp door
window roof garden school friend grandma grandpa mum dad brother sister baby child name hand foot head nose ear eye mouth tooth hair leg arm heart jacket
trousers shoe hat scarf dress bike scooter holiday winter summer autumn spring morning evening night day week year clock time street city village country world fire
light colour goal win point football cinema zoo pony llama koala panda dolphin jellyfish quiz yeti taxi box salad arrow rope ufo cup plate
fork spoon knife kitchen cave bridge key blossom toad sweets jam jelly quilt zip wax jazz jet jungle juggler kite kangaroo yoyo xylophone`,
  other: `and or but you he she it we they yes no good great super small big old new red blue green yellow purple pink grey black white fast slow loud quiet bright
dark warm cold hot wet funny tired happy kind wild easy hard high deep far near up down left right here there today always never often much more all every
play run race jump dance sing laugh paint read write type eat drink sleep fly swim build cook bake look find give take see hear call help come go ride want
can have be make say ask think know learn count press hold fall the a an with for on out at to from after off away sweet nice lovely later early fresh late`,
  proper: `Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December
London Paris Berlin Rome Tokyo Sydney Africa Europe Asia America Earth Mars Jupiter Saturn Emma Oliver Mia Leo Lily Noah Ava Max Zoe Jack Ella Sam`,
  home: 'a ad add ads all ask asks dad dads fad fall falls flag flags flask gal gala gas glad had hall halls has lad lads lag lash lass sad salad salads sash dash flash gash hash shall slash alas alfalfa',
  sentences: ['Hello, Grandma!', 'Where is the dog?', 'I like ice cream.', 'The ball is red.', 'Come on, let’s play!', 'Are you there?', 'Super, thanks!',
    'Ready, steady, go!', 'Who are you?', 'That is great!', 'Stop right there!', 'Where is my pen?', 'The cat is asleep.', 'Today is Sunday.',
    'I can type!', 'We are rock stars!', 'Pizza or pasta?', 'The shark is hungry.', 'Grandpa bakes a cake.', 'Off to school!', 'What is that?',
    'Have fun!', 'Good night, stars.', 'A dragon can fly.', 'My fish can swim.', 'Yes, I can!'],
  nums: ['1 2 3', '4 5 6', '7 8 9', '10 20 30', '42', '100', '2026', '3 bears', '7 dwarfs', '12 noon', '5 apples', '8 legs', '365 days', '0 mistakes!',
    '11 friends', '24 hours', '60 minutes', '1 dog, 2 cats', '4 seasons', '6 dice', '50 points', '9 8 7', '13 cookies', '99 stars'],
  long: "birthday butterfly chocolate strawberry rainbow playground adventure spaceship dinosaur trampoline skateboard basketball watermelon caterpillar crocodile lighthouse snowflake toothbrush grasshopper fireworks sunflower treasure pineapple homework friendship rollercoaster",
  twisters: ["Peter Piper picked a peck of pickled peppers.", "She sells sea shells by the sea shore.", "Red lorry, yellow lorry, red lorry, yellow lorry.", "How much wood would a woodchuck chuck?", "Betty Botter bought some butter.", "A big black bug bit a big black bear.", "Six slippery snails slid slowly seaward.", "Fuzzy Wuzzy was a bear, Fuzzy Wuzzy had no hair.", "Round the rugged rock the ragged rascal ran."],
},

/* ------------------------------------------------------------------ FRANÇAIS */
fr: {
  name: 'Français', locale: 'fr-FR',
  ui: {
    tag: 'Tape en rythme – deviens une rock star du clavier ! 🎸⌨️',
    namePh: 'Ton prénom', proNewTitle: 'Tous les niveaux sont ouverts tout de suite', proNew: '🚀 Pro', newPlayer: '+ Nouveau joueur',
    lang: '🌐 Langue',
    diff0: '🐢 Facile', diff1: '🐇 Moyen', diff2: '🐆 Difficile', diffN: ['Facile', 'Moyen', 'Difficile'],
    proMode: '🚀 Mode pro', proModeTitle: 'Tous les niveaux sont ouverts tout de suite – pour les adultes et ceux qui savent déjà taper',
    kbTitle: 'Repris automatiquement du système. Si tu changes de clavier, le jeu s’adapte aussitôt.',
    practice: 'Mode entraînement', practiceTitle: 'Les touches attendent sur la ligne jusqu’à ce que tu les tapes',
    help: 'Les touches arrivent dans le couloir du bon doigt. Appuie quand elles touchent la ligne. <b>Entrée</b> lance le turbo, <b>Échap</b> met en pause.',
    bCalib: '🎧 Régler le rythme', bWords: '✏️ Nos mots', bKeys: '⌨️ Mes touches', bSwitch: '👤 Changer de joueur',
    calibTitle: '🎧 Régler le rythme', calibTip: 'Appuie sur la <b>barre d’espace</b> exactement quand tu entends le clic. Il y a 14 clics.',
    start: 'Démarrer', back: 'Retour',
    pause: '⏸ Pause', resume: '▶ Continuer', restart: '🔁 Recommencer', toMap: '🗺️ Retour à la carte',
    again: '🔁 Encore', next: 'Suivant ▶', map: '🗺️ Carte',
    wordsTitle: '✏️ Nos mots',
    wordsTip: 'Écrivez vos propres mots ici, un par ligne ou séparés par des virgules : prénoms, animaux, plats préférés, mots rigolos … Ils ont leur propre niveau et reviennent plus souvent dans les autres niveaux de mots.',
    wordsPh: 'Maman\nPapa\nPizza\nFoot\nMamie Lucie', save: '💾 Enregistrer',
    keysTitle: '⌨️ Mes touches', keysTip: 'Vert = maîtrisé, jaune = ça vient, rouge = à travailler. Le jeu te propose plus souvent les touches difficiles.',
    space: 'Espace', SPACE: 'ESPACE', thumb: 'pouce',
    shiftR: '  +  ⇧ droite (auriculaire)', shiftL: '  +  ⇧ gauche (auriculaire)',
    ownLayout: 'Disposition perso', kbToast: '⌨️ Clavier : ',
    perfect: 'PARFAIT !', good: 'BIEN', ok: 'OK', missed: 'RATÉ', wrong: 'FAUX : ',
    turboReady: 'TURBO PRÊT – ENTRÉE !', turboOn: '🔥 TURBO x2 🔥',
    combo: ' combo', hits: 'précision', ready: 'Prêt ?', go: 'GO !',
    practiceBanner: '🧘 MODE ENTRAÎNEMENT – les touches t’attendent',
    caps: '⇪ Verr. Maj est activé ! Désactive-le, s’il te plaît.',
    bMoreStars: '⭐ Plus d’étoiles que jamais !', bRecord: '🏆 Nouveau record !',
    bFaster: '🚀 Super ! La prochaine fois, le tempo sera de {n} %', bSlower: '🐢 Un peu plus lent la prochaine fois ({n} %)', bCombo: '🔥 Combo de {n} !',
    rFailed: '💡 La scène s’est éteinte …', rPractice: '🧘 Entraînement terminé !', rStars: ['Presque !', 'Réussi !', 'Génial !', 'Rock star !'],
    failedTip: 'Plus d’énergie. Pas de souci : en « Facile », on ne peut pas perdre !', practiceNoStars: 'Pas d’étoiles en mode entraînement.',
    sPoints: 'Points', sHits: 'Précision', sCpm: 'Frappes / minute', sCombo: 'Meilleur combo', sPgo: 'Parfait / Bien / OK', sMissWrong: 'Ratés + erreurs', sAvg: 'Écart moyen',
    inSong: 'Dans ce morceau', overall: 'Au total',
    noData: 'Pas encore de données – joue quelques morceaux !', allGood: '{p}, toutes les touches étaient parfaites. Incroyable ! 🤩',
    weak: '{p}, ces touches coincent encore : {list} – elles reviendront plus souvent.',
    calCurrent: 'Décalage actuel : <b>{n} ms</b>', calListen: 'Écoute bien …', calHits: 'Frappes : {n}',
    calDone: 'C’est fait ! Décalage : <b>{n} ms</b> – le jeu le compense maintenant.', calFew: 'Pas assez de frappes – réessaie !',
    del: 'Supprimer', delConfirm: 'Supprimer « {name} » et toutes ses étoiles ?', proBadge: '🚀 PRO', firstPlayer: 'Crée d’abord un joueur 👇',
    customTitle: '⭐ Nos mots', customEmpty: 'Vide – clique pour ajouter des mots', customN: '{n} mots à nous', customHint: 'Prénoms, animaux, plats préférés …',
    tempo: 'Tempo', saved: '✔ {n} mots enregistrés.', dropped: ' Ignorés, car certains caractères ne sont pas sur le clavier : {list}',
    privacy: 'Confidentialité',
    bHands: "✋ Position des doigts",
    handsTitle: "✋ Où placer tes doigts",
    handsTips: "<li>Pose tes index sur <b>F</b> et <b>J</b> – tu y sens de petits reliefs.</li><li>Les autres doigts se placent à côté, sur la rangée du milieu. C’est leur <b>maison</b>.</li><li>Chaque couleur correspond à un doigt. Les touches arrivent dans le couloir de ce doigt.</li><li>Les pouces reposent sur la <b>barre d’espace</b>.</li><li>Après chaque touche, le doigt revient à la maison.</li>",
    handsGo: "C’est parti ! ▶",
    backup: "💾 Sauvegarder",
    restore: "📂 Charger une sauvegarde",
    restoreConfirm: "Ajouter {n} joueurs depuis ce fichier ? Les joueurs existants sont conservés ; pour un même joueur, la sauvegarde avec le plus d’étoiles l’emporte.",
    restoreOk: "✔ {n} joueurs chargés.",
    restoreBad: "Ce fichier n’est pas une sauvegarde Keyfever.",
    proHead: "🚀 Niveaux pro",
  },
  fingers: ['auriculaire gauche', 'annulaire gauche', 'majeur gauche', 'index gauche', 'index droit', 'majeur droit', 'annulaire droit', 'auriculaire droit'],
  layouts: { de: 'Allemand (QWERTZ)', ch: 'Suisse (QWERTZ)', us: 'Anglais (US, QWERTY)', uk: 'Anglais (UK, QWERTY)', fr: 'Français (AZERTY)', es: 'Espagnol (QWERTY)' },
  stages: {
    'erste-schritte': ['Premiers pas : F et J', 'Juste deux touches – celles avec les petits reliefs. Tout doux !'],
    'grund-links': ['Main gauche à la maison', 'La main gauche sur la rangée de repos'],
    'grund-rechts': ['Main droite à la maison', 'La main droite sur la rangée de repos, plus la barre d’espace'],
    'grundreihe': ['Toute la rangée de repos', 'Les deux mains et le milieu, premiers mots'],
    'oben': ['On monte', 'La rangée du haut arrive'],
    'oben-woerter': ['Disco des mots', 'Des mots avec la rangée de repos et celle du haut', 'Mots'],
    'unten': ['On descend', 'La rangée du bas arrive'],
    'alle': ['Toutes les lettres', 'Plein de mots', 'Mots A–Z'],
    'gross': ['Majuscules', 'Prénoms et villes avec la touche Maj', '⇧ + A–Z'],
    'umlaute': ['É È À Ç', 'Café, élève, voilà, garçon', 'É È À Ç', 'éèàçù'],
    'saetze': ['Le show de la ponctuation', 'Des phrases avec virgule, point, ! et ?', ', . ! ?'],
    'zahlen': ['Le rap des nombres', 'La rangée des chiffres tout en haut', '1 2 3 … 0'],
    'boss': ['Boss final : le Roi des touches', 'Tout mélangé – tu vas y arriver ?', '👑 Tout'],
    'profi-zeichen': ["Tempête de symboles", "# % & ( ) + = / – tout ce qu’il faut aux pros", "# % & ( ) + = /"],
    'profi-lang': ["Mots géants", "De longs mots sans pause", "XXL"],
    'profi-zunge': ["Virelangues", "Le chasseur et ses amis", "👅"],
    'profi-sprint': ["Sprint express", "Des phrases et des mots à toute vitesse", "⚡ 120 BPM"],
    'meister': ["Grand maître", "Le tout dernier niveau – tout, vite et mélangé", "👑👑"],
    'eigene': ['⭐ Nos mots', 'Vos propres mots de famille'],
  },
  nouns: `chien chat souris maison arbre ballon voiture bus train bateau poisson oiseau cheval vache mouton chèvre poule canard oie lapin hérisson renard loup ours
lion tigre singe zèbre girafe éléphant crocodile pingouin hibou abeille fourmi scarabée araignée escargot grenouille baleine requin pieuvre phoque mouette
pomme poire banane cerise fraise melon raisin citron pain fromage beurre lait jus eau thé cacao pizza nouille soupe gâteau biscuit glace tarte miel sucre sel
oeuf saucisse lune soleil étoile ciel nuage pluie neige vent orage éclair mer lac fleuve montagne forêt prairie fleur rose herbe pierre sable île plage vague
navire fusée planète dragon chevalier château roi reine prince sorcière magie pirate trésor carte robot monstre guitare tambour musique chanson danse fête jeu
dé puzzle livre cahier crayon table chaise lit lampe porte fenêtre toit jardin école ami mamie papi maman papa frère soeur bébé enfant nom main pied tête nez
oreille bouche dent cheveux jambe bras coeur veste pantalon chaussure bonnet écharpe robe vélo trottinette vacances hiver été automne printemps matin soir
nuit jour semaine année heure temps rue ville village pays monde feu lumière couleur but victoire point football cinéma zoo poney lama koala panda dauphin
méduse quiz yéti taxi boîte salade flèche corde ovni tasse assiette fourchette cuillère couteau cuisine grotte pont clé bonbon crêpe café élève garçon kiwi
wagon xylophone zéro kangourou koala yaourt`,
  other: `et ou mais je tu il elle on nous vous ils oui non bon super petit grand vieux neuf rouge bleu vert jaune violet gris noir blanc vite lent fort doux chaud
froid drôle gentil sage joli content sauter danser chanter rire lire écrire taper manger boire dormir voler nager jouer courir chercher trouver donner prendre
voir entendre aider venir aller vouloir pouvoir avoir être faire dire penser savoir compter le la les un une des avec pour sur dans de du à après voilà déjà
très beaucoup toujours jamais ici là demain hier tard tôt`,
  proper: `Paris Lyon Marseille Nice Bordeaux Lille Toulouse France Belgique Suisse Canada Québec Afrique Europe Asie Amérique Terre Mars Jupiter Saturne
Léa Hugo Emma Louis Chloé Lucas Inès Jules Manon Gabriel Zoé Noé`,
  home: 'la sa mal gag flash salsa gala halal alla',
  sentences: ['Salut, mamie !', 'Où est le chien ?', 'J’aime la glace.', 'Le ballon est rouge.', 'Viens, on joue !', 'Tu es là ?', 'Super, merci !',
    'À vos marques, prêts, partez !', 'Qui es-tu ?', 'C’est génial !', 'Stop, on arrête !', 'Où est mon crayon ?', 'Le chat dort.', 'Aujourd’hui, c’est dimanche.',
    'Je sais taper !', 'Nous sommes des rock stars !', 'Pizza ou pâtes ?', 'Le requin a faim.', 'Mamie fait un gâteau.', 'En route pour l’école !', 'Qu’est-ce que c’est ?',
    'Amuse-toi bien !', 'Bonne nuit, la lune.', 'Un dragon vole.', 'Mon poisson sait nager.', 'Oui, je veux !'],
  nums: ['1 2 3', '4 5 6', '7 8 9', '10 20 30', '42', '100', '2026', '3 ours', '7 nains', '12 heures', '5 pommes', '8 pattes', '365 jours', '0 faute !',
    '11 amis', '24 heures', '60 minutes', '1 chien, 2 chats', '4 saisons', '6 dés', '50 points', '9 8 7', '13 biscuits', '99 étoiles'],
  long: "anniversaire papillon chocolat arc-en-ciel trampoline dinosaure aventure astronaute bibliothèque télescope parapluie hippopotame crocodile chevalier coccinelle locomotive marionnette champignon kangourou pamplemousse feuilleton récréation skateboard grenouille montgolfière",
  twisters: ["Un chasseur sachant chasser doit savoir chasser sans son chien.", "Les chaussettes de l’archiduchesse sont-elles sèches ?", "Si six scies scient six cyprès, six cents scies scient six cents cyprès.", "Ton thé t’a-t-il ôté ta toux ?", "Je veux et j’exige d’exquises excuses.", "Trois tortues trottaient sur un trottoir très étroit.", "Cinq chiens chassent six chats.", "Panier, piano, panier, piano."],
},

/* ------------------------------------------------------------------ ESPAÑOL */
es: {
  name: 'Español', locale: 'es-ES',
  ui: {
    tag: '¡Teclea al ritmo y conviértete en una estrella del rock del teclado! 🎸⌨️',
    namePh: 'Tu nombre', proNewTitle: 'Todos los niveles se abren al instante', proNew: '🚀 Pro', newPlayer: '+ Nuevo jugador',
    lang: '🌐 Idioma',
    diff0: '🐢 Fácil', diff1: '🐇 Medio', diff2: '🐆 Difícil', diffN: ['Fácil', 'Medio', 'Difícil'],
    proMode: '🚀 Modo pro', proModeTitle: 'Todos los niveles se abren al instante, para adultos y para quien ya sabe teclear',
    kbTitle: 'Se toma automáticamente del sistema. Si cambias la distribución del teclado, el juego se adapta al momento.',
    practice: 'Modo práctica', practiceTitle: 'Las teclas esperan en la línea hasta que las pulses',
    help: 'Las teclas llegan por el carril del dedo correcto. Púlsalas cuando toquen la línea. <b>Intro</b> activa el turbo, <b>Esc</b> pausa.',
    bCalib: '🎧 Ajustar ritmo', bWords: '✏️ Nuestras palabras', bKeys: '⌨️ Mis teclas', bSwitch: '👤 Cambiar jugador',
    calibTitle: '🎧 Ajustar ritmo', calibTip: 'Pulsa la <b>barra espaciadora</b> justo cuando oigas el clic. Son 14 clics.',
    start: 'Empezar', back: 'Volver',
    pause: '⏸ Pausa', resume: '▶ Seguir', restart: '🔁 Reiniciar', toMap: '🗺️ Volver al mapa',
    again: '🔁 Otra vez', next: 'Siguiente ▶', map: '🗺️ Mapa',
    wordsTitle: '✏️ Nuestras palabras',
    wordsTip: 'Escribid aquí vuestras propias palabras, una por línea o separadas por comas: nombres, mascotas, comida favorita, palabras graciosas … Tienen su propio nivel y salen más a menudo en los demás niveles de palabras.',
    wordsPh: 'Mamá\nPapá\nPizza\nFútbol\nAbuela Carmen', save: '💾 Guardar',
    keysTitle: '⌨️ Mis teclas', keysTip: 'Verde = dominada, amarillo = casi, rojo = hay que practicar. El juego te manda más a menudo las teclas difíciles.',
    space: 'Espacio', SPACE: 'ESPACIO', thumb: 'pulgar',
    shiftR: '  +  ⇧ derecha (meñique)', shiftL: '  +  ⇧ izquierda (meñique)',
    ownLayout: 'Distribución propia', kbToast: '⌨️ Teclado: ',
    perfect: '¡PERFECTO!', good: 'BIEN', ok: 'OK', missed: 'FALLO', wrong: 'MAL: ',
    turboReady: '¡TURBO LISTO! INTRO', turboOn: '🔥 TURBO x2 🔥',
    combo: ' combo', hits: 'aciertos', ready: '¿Listo?', go: '¡YA!',
    practiceBanner: '🧘 MODO PRÁCTICA: las teclas te esperan',
    caps: '⇪ ¡Bloq Mayús está activado! Desactívalo, por favor.',
    bMoreStars: '⭐ ¡Más estrellas que nunca!', bRecord: '🏆 ¡Nuevo récord!',
    bFaster: '🚀 ¡Genial! La próxima vez el tempo será {n} %', bSlower: '🐢 La próxima vez, un poco más lento ({n} %)', bCombo: '🔥 ¡Combo de {n}!',
    rFailed: '💡 El escenario se ha apagado …', rPractice: '🧘 ¡Práctica completada!', rStars: ['¡Casi!', '¡Conseguido!', '¡Genial!', '¡Estrella del rock!'],
    failedTip: 'Se acabó la energía. Tranquilo: en «Fácil» no se puede perder.', practiceNoStars: 'En el modo práctica no hay estrellas.',
    sPoints: 'Puntos', sHits: 'Aciertos', sCpm: 'Pulsaciones / minuto', sCombo: 'Mejor combo', sPgo: 'Perfecto / Bien / OK', sMissWrong: 'Fallos + errores', sAvg: 'Desfase medio',
    inSong: 'En esta canción', overall: 'En total',
    noData: 'Aún no hay datos: ¡juega unas canciones!', allGood: '{p} acertaste todas las teclas. ¡Increíble! 🤩',
    weak: '{p} aún cuestan estas teclas: {list}. Ahora saldrán más a menudo.',
    calCurrent: 'Desfase actual: <b>{n} ms</b>', calListen: 'Escucha bien …', calHits: 'Pulsaciones: {n}',
    calDone: '¡Listo! Desfase: <b>{n} ms</b>. El juego lo compensa a partir de ahora.', calFew: 'Muy pocas pulsaciones. ¡Inténtalo otra vez!',
    del: 'Borrar', delConfirm: '¿Borrar a «{name}» con todas sus estrellas?', proBadge: '🚀 PRO', firstPlayer: 'Primero crea un jugador 👇',
    customTitle: '⭐ Nuestras palabras', customEmpty: 'Vacío: haz clic para añadir palabras', customN: '{n} palabras propias', customHint: 'Nombres, mascotas, comida favorita …',
    tempo: 'Tempo', saved: '✔ {n} palabras guardadas.', dropped: ' Omitidas porque algunos caracteres no están en el teclado: {list}',
    privacy: 'Privacidad',
    bHands: "✋ Posición de los dedos",
    handsTitle: "✋ Dónde van tus dedos",
    handsTips: "<li>Pon los índices sobre la <b>F</b> y la <b>J</b>: ahí notarás una rayita.</li><li>Los demás dedos van al lado, en la fila del medio. Es su <b>casa</b>.</li><li>Cada color corresponde a un dedo. Las teclas llegan por el carril de ese dedo.</li><li>Los pulgares descansan sobre la <b>barra espaciadora</b>.</li><li>Después de cada pulsación, el dedo vuelve a casa.</li>",
    handsGo: "¡Vamos! ▶",
    backup: "💾 Guardar partidas",
    restore: "📂 Cargar partidas",
    restoreConfirm: "¿Añadir {n} jugadores de este archivo? Los jugadores actuales se mantienen; si un jugador ya existe, gana la partida con más estrellas.",
    restoreOk: "✔ {n} jugadores cargados.",
    restoreBad: "Este archivo no es una partida de Keyfever.",
    proHead: "🚀 Niveles pro",
  },
  fingers: ['meñique izquierdo', 'anular izquierdo', 'corazón izquierdo', 'índice izquierdo', 'índice derecho', 'corazón derecho', 'anular derecho', 'meñique derecho'],
  layouts: { de: 'Alemán (QWERTZ)', ch: 'Suizo (QWERTZ)', us: 'Inglés (EE. UU., QWERTY)', uk: 'Inglés (R. U., QWERTY)', fr: 'Francés (AZERTY)', es: 'Español (QWERTY)' },
  stages: {
    'erste-schritte': ['Primeros pasos: F y J', 'Solo dos teclas, las que tienen una rayita. ¡Con calma!'],
    'grund-links': ['Mano izquierda en casa', 'La mano izquierda en la fila guía'],
    'grund-rechts': ['Mano derecha en casa', 'La mano derecha en la fila guía, más la barra espaciadora'],
    'grundreihe': ['Toda la fila guía', 'Las dos manos y el centro, primeras palabras'],
    'oben': ['Hacia arriba', 'Llega la fila de arriba'],
    'oben-woerter': ['Disco de palabras', 'Palabras con la fila guía y la de arriba', 'Palabras'],
    'unten': ['Hacia abajo', 'Llega la fila de abajo'],
    'alle': ['Todas las letras', 'Muchísimas palabras', 'Palabras A–Z'],
    'gross': ['Mayúsculas', 'Nombres y lugares con Mayús', '⇧ + A–Z'],
    'umlaute': ['La Ñ', 'Niño, araña, mañana', 'Ñ', 'ñ'],
    'saetze': ['El show de la puntuación', 'Frases con coma, punto, ¡! y ¿?', ', . ¡! ¿?'],
    'zahlen': ['El rap de los números', 'La fila de números de arriba del todo', '1 2 3 … 0'],
    'boss': ['Jefe final: el Rey del Teclado', 'Todo mezclado. ¿Lo conseguirás?', '👑 Todo'],
    'profi-zeichen': ["Tormenta de símbolos", "# % & ( ) + = /: todo lo que necesitan los pros", "# % & ( ) + = /"],
    'profi-lang': ["Palabras gigantes", "Palabras largas sin pausa", "XXL"],
    'profi-zunge': ["Trabalenguas", "Tres tristes tigres y compañía", "👅"],
    'profi-sprint': ["Sprint veloz", "Frases y palabras a toda velocidad", "⚡ 120 BPM"],
    'meister': ["Gran maestro", "El último nivel: todo, rápido y mezclado", "👑👑"],
    'eigene': ['⭐ Nuestras palabras', 'Vuestras propias palabras de familia'],
  },
  nouns: `perro gato ratón casa árbol pelota coche autobús tren barco pez pájaro caballo vaca oveja cabra gallina pato ganso conejo erizo zorro lobo oso león tigre
mono cebra jirafa elefante cocodrilo pingüino búho abeja hormiga escarabajo araña caracol rana ballena tiburón pulpo foca gaviota manzana pera plátano cereza
fresa melón uva limón pan queso mantequilla leche zumo agua té cacao pizza fideo sopa pastel galleta helado tarta miel azúcar sal huevo salchicha luna sol
estrella cielo nube lluvia nieve viento tormenta rayo mar lago río montaña bosque prado flor rosa hierba piedra arena isla playa ola cohete planeta dragón
caballero castillo rey reina príncipe bruja magia pirata tesoro mapa robot monstruo guitarra tambor música canción baile fiesta juego dado puzle libro
cuaderno lápiz mesa silla cama lámpara puerta ventana tejado jardín escuela amigo abuela abuelo mamá papá hermano hermana bebé niño niña nombre mano pie
cabeza nariz oreja ojo boca diente pelo pierna brazo corazón chaqueta pantalón zapato gorro bufanda vestido bicicleta patinete vacaciones invierno verano
otoño primavera mañana tarde noche día semana año reloj tiempo calle ciudad pueblo país mundo fuego luz color gol victoria punto fútbol cine zoo poni llama
koala panda delfín medusa yeti taxi caja ensalada flecha cuerda ovni taza plato tenedor cuchara cuchillo cocina cueva puente llave dulce piña muñeca uña
cumpleaños sueño kiwi xilófono canguro yogur`,
  other: `y o pero yo tú él ella nosotros sí no bueno genial súper pequeño grande viejo nuevo rojo azul verde amarillo morado gris negro blanco rápido lento fuerte
suave caliente frío divertido feliz cansado amable salvaje fácil difícil alto bajo lejos cerca arriba abajo izquierda derecha aquí allí hoy siempre nunca mucho
más todo jugar correr saltar bailar cantar reír pintar leer escribir teclear comer beber dormir volar nadar construir cocinar buscar encontrar dar tomar ver oír
ayudar venir ir querer poder tener ser hacer decir pensar saber contar el la los las un una con para en de del a sin muy`,
  proper: `Madrid Barcelona Sevilla Valencia Bilbao Málaga España México Argentina Chile Colombia Perú Europa África Asia América Tierra Marte Júpiter Saturno
Lucía Hugo Martina Pablo Sofía Mateo Valeria Daniel Julia Leo Paula Álvaro`,
  home: 'da das las sal ala alas sala salsa hada hadas falda faldas gala gafas saga',
  sentences: ['¡Hola, abuela!', '¿Dónde está el perro?', 'Me gusta el helado.', 'La pelota es roja.', '¡Vamos a jugar!', '¿Estás ahí?', '¡Súper, gracias!',
    'Preparados, listos, ¡ya!', '¿Quién eres?', '¡Qué genial!', '¡Alto ahí!', '¿Dónde está mi lápiz?', 'El gato duerme.', 'Hoy es domingo.',
    '¡Sé escribir!', '¡Somos estrellas del rock!', '¿Pizza o pasta?', 'El tiburón tiene hambre.', 'La abuela hace un pastel.', '¡A la escuela!', '¿Qué es eso?',
    '¡Diviértete!', 'Buenas noches, luna.', 'Un dragón vuela.', 'Mi pez sabe nadar.', '¡Sí, quiero!'],
  nums: ['1 2 3', '4 5 6', '7 8 9', '10 20 30', '42', '100', '2026', '3 osos', '7 enanitos', '12 horas', '5 manzanas', '8 patas', '365 días', '¡0 fallos!',
    '11 amigos', '24 horas', '60 minutos', '1 perro, 2 gatos', '4 estaciones', '6 dados', '50 puntos', '9 8 7', '13 galletas', '99 estrellas'],
  long: "cumpleaños mariposa chocolate arcoíris trampolín dinosaurio aventura astronauta biblioteca telescopio paraguas hipopótamo cocodrilo caballero mariquita locomotora marioneta champiñón canguro murciélago calabaza bicicleta rompecabezas helicóptero dromedario",
  twisters: ["Tres tristes tigres tragaban trigo en un trigal.", "Pablito clavó un clavito.", "El perro de San Roque no tiene rabo.", "Erre con erre cigarro, erre con erre barril.", "Como poco coco como, poco coco compro.", "Pepe Pecas pica papas con un pico.", "Si Pancha plancha con cuatro planchas, ¿con cuántas planchas plancha Pancha?", "Cuando cuentes cuentos, cuenta cuántos cuentos cuentas."],
},
};

/* Sprache des Systems erraten */
function detectLang() {
  const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
  for (const l of list) { const k = String(l).slice(0, 2).toLowerCase(); if (LANGS[k]) return k; }
  return 'en';
}
/* Passendes Standard-Tastaturlayout, solange das System noch nichts verraten hat */
function defaultLayoutFor(lang) {
  const nl = String(navigator.language || '').toLowerCase();
  if (nl === 'de-ch' || nl === 'fr-ch' || nl === 'it-ch') return 'ch';
  return { de: 'de', en: nl === 'en-us' ? 'us' : 'uk', fr: nl === 'fr-ca' ? 'us' : 'fr', es: 'es' }[lang] || 'us';
}
