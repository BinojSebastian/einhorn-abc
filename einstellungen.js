/* =====================================================================
   EINSTELLUNGEN – Einhorn-ABC
   Stufe 1, Schlafenszeit, Punkte, Berg-Stationen, Mischung pro Runde,
   Lob und alle Sätze, die das Einhorn sagt.
   ---------------------------------------------------------------------
   SO BEARBEITEST DU DIESE DATEI
   - Am einfachsten direkt auf GitHub: Datei anklicken, oben rechts auf den
     Stift (✏️ „Edit this file“), ändern, unten „Commit changes“.
   - Texte stehen immer in "Anführungszeichen". Zwischen zwei Einträgen steht
     ein Komma. Zeilen mit // davor sind nur Notizen und werden ignoriert.
   - Danach die App auf dem iPad einmal ganz schließen und mit Internet neu
     öffnen. CACHE_VERSION in sw.js muss dafür NICHT erhöht werden.
   - Steckt ein Tippfehler in der Datei, spielt die App mit der letzten
     funktionierenden Fassung weiter und zeigt im Elternmenü ›
     Bibliothek an, in welcher Datei und Zeile der Fehler steckt.
   - {einhorn} wird durch den Namen des Einhorns ersetzt, {name} durch
     den Namen des Kindes.
   ===================================================================== */
var CONFIG = {
  // Karten pro Runde (ohne Wiederholungen)
  kartenProRunde: 10,

  // ---------- Das Kind spielt allein und tippt die Antwort an ----------
  // (ABC auf Stufe 1 und 2, English auf Stufe 1)
  einfach: {
    // Medaille nach Treffern beim ERSTEN Tipp (von 10). "ab" = so viele Treffer braucht es.
    medaillen: [
      { ab: 9, platz: 1, punkte: 4, szene: "gold"   },
      { ab: 7, platz: 2, punkte: 3, szene: "silber" },
      { ab: 5, platz: 3, punkte: 2, szene: "bronze" },
      { ab: 0, platz: 4, punkte: 1, szene: "wiese"  }
    ],
    // So oft muss ein Bild beim ersten Tipp gefunden sein, bis es als Sticker im Album klebt.
    // Das zählt über mehrere Runden hinweg. Einmal verdiente Sticker bleiben.
    stickerTreffer: 3,
    // Laute, die man allein sprechen kann. Nur hier heißt es „Mmmm wie Maus!“. Bei allen anderen
    // Buchstaben fragt das Einhorn nach dem Wort: „Womit fängt Tiger an?“
    dehnbar: ["A", "E", "I", "O", "U", "M", "L", "S", "N", "R", "F"],
    // Diese davon spricht das Einhorn kurz („E wie Esel! Wo ist das E?“), die übrigen gezogen („Mmmm“).
    kurz: ["A", "E", "I", "O", "U"],
    // Diese Buchstaben stehen nie zusammen zur Wahl (sehen ähnlich aus oder klingen ähnlich).
    // Zusammengehörende Zeichen mit Leerzeichen trennen.
    nieZusammen: ["M N", "M W", "E F", "I L J Y", "O U", "O Q", "O C G", "F S", "S Z", "C K Q", "C Z", "G K",
      "B P R", "B D", "D T", "V W F", "V U Y", "K X"],
    // Dasselbe für die Laute und schwierigen Buchstaben auf Stufe 2
    nieZusammenMittel: ["Sch St Sp Ch", "Ei Eu", "Ö Ü", "Ä Eu", "J Y", "C Q X", "V Pf", "Au Eu"],
    // Diese Mischung kommt in einer Runde mit 10 Aufgaben dran: etwa so viele unsichere, neue und
    // sichere Buchstaben. Nach einer Goldrunde kommen mehr neue. Die allererste Runde hat
    // „ersteRunde“ verschiedene Buchstaben, einige davon zweimal.
    runde: { unsicher: 6, neu: 2, sicher: 2, neuNachGold: 4, ersteRunde: 6 },
    // In dieser Reihenfolge kommen neue Buchstaben dazu. Davor kommen die Buchstaben des Namens,
    // wenn er im Elternmenü unter „Spiel“ eingetragen ist.
    reihenfolge: ["A", "M", "S", "I", "L", "E", "U", "N", "R", "F", "O", "T", "K", "B", "H", "D", "P", "G", "W", "J", "Z", "V", "C", "Y", "X", "Q"],
    reihenfolgeMittel: ["Ei", "Au", "Sch", "St", "Eu", "Sp", "Ö", "Ä", "Ü", "J", "V", "Ch", "Pf", "ß", "C", "Y", "X", "Q"],
    // Tippt das Kind so lange nicht, fragt das Einhorn noch einmal, höchstens dreimal. Beim dritten
    // Mal leuchtet die Antwort (Millisekunden, 0 = nie).
    nachfragenMs: 8000,
    // So lange hört das Einhorn beim Nachsprechen höchstens zu (Millisekunden).
    nachsprechenMs: 4000,
    // Pause nach einer gelösten Aufgabe (Millisekunden).
    pauseMs: 700
  },
  // ---------- Suchauftrag nach der letzten Runde des Tages ----------
  // English, je Thema: Das erste Bild ist richtig, die anderen beiden sind falsch.
  suchauftraege: {
    tiere:    { satz: "Can you find a toy animal?",  bilder: [["teddy", "🧸"], ["cup", "☕"], ["book", "📖"]] },
    essen:    { satz: "Can you find the milk?",      bilder: [["milk", "assets/images/motiv-milch.svg"], ["ball", "⚽"], ["socks", "assets/images/motiv-socken.svg"]] },
    familie:  { satz: "Can you give someone a hug?", bilder: [["", "🤗"], ["spoon", "🥄"], ["car", "🚗"]] },
    anziehen: { satz: "Can you find your shoes?",    bilder: [["shoes", "assets/images/motiv-schuhe.svg"], ["apple", "assets/images/motiv-apfel.svg"], ["bed", "🛏️"]] }
  },
  // ABC: Dinge, die es zu Hause gibt, nach Anfangsbuchstaben. Eins davon ist richtig,
  // die falschen Bilder kommen von anderen Buchstaben.
  zuhause: {
    A: [["Apfel", "assets/images/motiv-apfel.svg"], ["Ananas", "🍍"]],
    B: [["Buch", "📖"], ["Ball", "🏀"], ["Bett", "🛏️"], ["Banane", "assets/images/motiv-banane.svg"]],
    D: [["Dusche", "🚿"], ["Dose", "🥫"]],
    F: [["Fenster", "🪟"], ["Feder", "🪶"]],
    G: [["Gabel", "🍴"], ["Gurke", "assets/images/motiv-gurke.svg"]],
    H: [["Hose", "👖"], ["Hut", "assets/images/motiv-hut.svg"], ["Handschuhe", "🧤"]],
    J: [["Jacke", "assets/images/motiv-jacke.svg"]],
    K: [["Käse", "assets/images/motiv-kaese.svg"], ["Kuchen", "🍰"], ["Keks", "🍪"], ["Kleid", "assets/images/motiv-kleid.svg"]],
    L: [["Löffel", "🥄"], ["Lolli", "🍭"], ["Lupe", "🔍"], ["Lineal", "📏"]],
    M: [["Milch", "assets/images/motiv-milch.svg"], ["Möhre", "🥕"], ["Melone", "🍉"]],
    N: [["Nudeln", "🍝"], ["Nuss", "🥜"], ["Nadel", "🪡"]],
    P: [["Pizza", "🍕"], ["Paket", "📦"]],
    R: [["Rucksack", "🎒"], ["Ring", "💍"], ["Radio", "📻"]],
    S: [["Sofa", "🛋️"], ["Socke", "assets/images/motiv-socken.svg"], ["Salat", "🥗"]],
    T: [["Tomate", "🍅"], ["Tasse", "☕"], ["Teddy", "🧸"], ["Telefon", "☎️"]],
    U: [["Uhr", "⌚"], ["Unterhose", "🩲"]],
    W: [["Wasser", "💧"], ["Würfel", "🎲"], ["Wolle", "🧶"]],
    Z: [["Zahnbürste", "🪥"], ["Zitrone", "🍋"]]
  },

  // ---------- Tipp für unterwegs (Wochenblick im Elternmenü) ----------
  // Wird nur angezeigt, nicht gesprochen. Beginnt ein Wort nicht mit dem Zeichen, heißt der Tipp
  // „Wörter, in denen ein … steckt“.
  unterwegs: {
    A: ["Ampel", "Ast"], B: ["Baum", "Bus"], C: ["Camper", "Clown"], D: ["Dach", "Dorf"], E: ["Ente", "Erde"], F: ["Fahrrad", "Feder"],
    G: ["Gras", "Garten"], H: ["Hund", "Haus"], I: ["Igel", "Insel"], J: ["Jacke", "Junge"], K: ["Kran", "Katze"], L: ["Laterne", "Leiter"],
    M: ["Mauer", "Motorrad"], N: ["Nest", "Nuss"], O: ["Obst", "Ohr"], P: ["Park", "Pilz"], Q: ["Quark", "Quadrat"], R: ["Rutsche", "Rad"],
    S: ["Sand", "Sonne"], T: ["Tür", "Taube"], U: ["Uhr", "Ufer"], V: ["Vogel", "Vater"], W: ["Wolke", "Wasser"], X: ["Taxi", "Hexe"],
    Y: ["Pony", "Baby"], Z: ["Zaun", "Zebrastreifen"],
    "Ä": ["Käfer", "Bär"], "Ö": ["Löwe", "Vögel"], "Ü": ["Tür", "Brücke"], "ß": ["Fuß", "Straße"],
    EI: ["Eis", "Eimer"], AU: ["Auto", "Auge"], EU: ["Eule", "Euro"], SCH: ["Schaukel", "Schild"], CH: ["Buch", "Dach"],
    ST: ["Stein", "Straße"], SP: ["Spielplatz", "Spinne"], PF: ["Pfütze", "Pferd"]
  },

  // Schlafenszeit: Nach so vielen Runden am Tag schläft das Einhorn (0 = nie).
  // Das ist nur die Vorgabe – im Elternmenü unter „Spiel“ lässt sie sich ändern.
  rundenBisSchlafenszeit: 3,

  // ---------- Mit Haken und X: ABC auf Stufe 3, English auf Stufe 2 und 3 ----------
  // Haken und X erscheinen erst, wenn das Kind gesprochen und sich selbst gehört hat.
  sprechenMs: 6000,           // so lange hört das Einhorn dabei höchstens zu
  hakenNachMs: 4000,          // ohne Mikrofon erscheinen Haken und X nach dieser Zeit
  // Bewertung nach Anzahl der Versuche (gezeigte Karten inkl. Wiederholungen).
  // "bis" = höchste Versuchszahl für diesen Platz.
  bewertung: [
    { bis: 11,       platz: 1, punkte: 4, szene: "gold"   },
    { bis: 13,       platz: 2, punkte: 3, szene: "silber" },
    { bis: 15,       platz: 3, punkte: 2, szene: "bronze" },
    { bis: Infinity, platz: 4, punkte: 1, szene: "wiese"  }
  ],

  // Einhorn-Berg: Stationen mit Punktgrenze. Die letzte Station ist das Ziel.
  stationen: [
    { name: "Feld",            punkte: 0,  symbol: "🌼", satz: "Wir sind auf dem Feld!" },
    { name: "Wald",            punkte: 10, symbol: "🌲", satz: "Wir sind im Wald!" },
    { name: "Bergfuß",         punkte: 20, symbol: "🪨", satz: "Wir sind am Bergfuß!" },
    { name: "Aufstieg",        punkte: 30, symbol: "🥾", satz: "Wir sind beim Aufstieg!" },
    { name: "Steilwand",       punkte: 40, symbol: "🧗‍♀️", satz: "Wir sind an der Steilwand!" },
    { name: "Gipfel",          punkte: 50, symbol: "🏔️", satz: "Wir sind auf dem Gipfel!" },
    { name: "Über den Wolken", punkte: 60, symbol: "🌈", satz: "Wir sind über den Wolken!" }
  ],
  // Punkte über dem Ziel werden in die nächste Bergtour mitgenommen.
  ueberschussMitnehmen: true,

  // Mischung pro Runde (zusammen 10)
  mischung: {
    abc: { S: { silbenwoerter: 4, silben: 4, laute: 2 } },
    en:  { M: { woerter: 5, saetze: 5 },   S: { woerter: 0, saetze: 10 } }
  },
  // Feinregeln für die Auswahl
  auswahl: {
    enSchwerSaetzeAusS: 6,   // bei English Stufe 3: Sätze aus S …
    enSchwerSaetzeAusM: 4    // … und aus M
  },

  // Körbchen (Einhorntraining): so oft muss eine Karte danach richtig sein, bis sie es verlässt.
  // Das zählt im Training und in normalen Runden.
  trainingRichtigBisFertig: 2,

  // Spracherkennung
  sprechversuche: 3,          // höchstens so viele Sprechversuche pro Karte
  pauseNachNochmalMs: 1200,   // Pause nach dem sanften „Nochmal“-Ton
  hoerDauerMs: 7000,          // so lange wird pro Versuch höchstens zugehört
  nochmalAnsagen: false,      // true = nach einem Fehlversuch zusätzlich „Nochmal!“ / „Try again!“ sagen
  nochmalSprechenDe: "Nochmal!",
  nochmalSprechenEn: "Try again!",

  // Typische Laut-Varianten für die deutsche Spracherkennung. Safari schreibt bei kleinen
  // Kindern oft zuerst so etwas wie „ah“, „äh“, „hm“ statt des reinen Lauts.
  // Gedehnte Formen („aaah“, „mmmh“, „sss“) werden automatisch mit erkannt.
  lautVarianten: {
    a: ["ah", "ha", "aha", "ach"],      e: ["eh", "ä", "he", "ey", "hey", "ehe", "ähm"],
    i: ["ih", "ie", "hi", "y"],         o: ["oh", "ho", "oho"],
    u: ["uh", "hu", "uhu"],             m: ["mmh", "hm", "mhm", "äm", "ähm"],
    l: ["äl", "elle"],                  s: ["zz", "ps", "pst"],
    n: ["än", "ähn"],                   r: ["är", "ähr", "grr"],
    f: ["pf", "uff"],                   h: ["hä", "he"],
    w: ["wä", "ve"],                    ts: ["z", "tz", "tse"],
    "ä": ["äh", "eh", "e", "ae"],       "ö": ["öh", "oe"],          "ü": ["üh", "ue"],
    ei: ["hei", "hai", "ey", "hey"],    au: ["aua", "hau", "ow"],   eu: ["hoi", "heu", "oy"]
  },

  // Spiel English: Karte beim Erscheinen einmal automatisch vorlesen (je Stufe)
  enAutoVorlesen: { M: true, S: true },

  // Ablauf
  naechsteKarteMs: 1000,      // Pause nach „richtig“
  szeneDauerMs: 6500,         // Länge der Belohnungsszene (per Tipp überspringbar)

  // Lob – wird nur vorgelesen, wenn im Elternmenü „Lob vorlesen“ an ist
  lobDe: ["Super!", "Toll gemacht!", "Klasse!", "{einhorn} freut sich!", "Du bist ein Lese-Star!"],
  lobEn: ["Well done!", "Great job!", "Super!", "Fantastic!", "{einhorn} is so proud!"],
  szenenLob: ["Toll geübt! {einhorn} ist so stolz auf dich!", "Super gemacht! {einhorn} freut sich riesig!", "Juhu! {einhorn} hat dich lieb!"],

  // Namen für das Einhorn. Nur diese Namen sind aufgenommen. Bei einem neuen Namen bleibt das
  // Einhorn stumm, bis die Sätze im Elternmenü unter „Töne & Stimmen“ eingesprochen sind.
  namensVorschlaege: ["Luna", "Stella", "Glitzer", "Rosalie", "Sternchen"],

  // ---------- Was das Einhorn sagt ----------
  // Tipp aufs Einhorn im Hauptmenü: ein Satz im Wechsel (nie zweimal derselbe hintereinander)
  einhornSaetze: [
    "Ich bin {einhorn}!",
    "Hallo, ich bin {einhorn}!",
    "Ich bin {einhorn}. Spielst du mit mir?",
    "Ich bin {einhorn}! Schön, dass du da bist!"
  ],
  // Namensgebung beim ersten Start (und im Elternmenü › „Einhorn neu kennenlernen“)
  introFrage: "Hallo! Ich bin dein Einhorn. Ich habe noch keinen Namen. Wie soll ich heißen?",
  introNameFehlt: "Bitte gib mir einen Namen.",
  introFertig: "Juhu! Ich heiße {einhorn}! Lass uns zusammen spielen!",
  // Schlafenszeit
  muedeSatz: "Uaah, ich bin müde. Schlaf gut, bis bald!",
  schlaeftSatz: "Psst, ich schlafe.",
  weckenSatz: "Ein Erwachsener kann das Einhorn wecken.",
  sprechenSatz: "Wie klingt das?",   // erste Karte auf Stufe 3
  aufhoerenSatz: "Wirklich aufhören?",
  // Ganz oben am Berg
  kroneSatz: "Hurra! Wir sind über den Wolken! {einhorn} bekommt eine Krone!",
  kroneNochmalSatz: "Wir sind über den Wolken! {einhorn} trägt eine Krone!",
  neueTourSatz: "Jetzt beginnt eine neue Bergtour!"
};
