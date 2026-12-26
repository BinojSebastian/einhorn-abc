/* =====================================================================
   EINSTELLUNGEN – Einhorn-ABC
   Stufe Einfach, Schlafenszeit, Punkte, Berg-Stationen, Mischung pro Runde,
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

  // ---------- Stufe Einfach: Das Kind spielt allein und tippt die Antwort an ----------
  einfach: {
    // Medaille nach Treffern beim ERSTEN Tipp (von 10). "ab" = so viele Treffer braucht es.
    medaillen: [
      { ab: 9, platz: 1, punkte: 4, szene: "gold"   },
      { ab: 7, platz: 2, punkte: 3, szene: "silber" },
      { ab: 5, platz: 3, punkte: 2, szene: "bronze" },
      { ab: 0, platz: 4, punkte: 1, szene: "wiese"  }
    ],
    // So oft muss ein Bild beim ersten Tipp gefunden sein, bis es ein Sticker wird
    // (gezählt wird schon jetzt, das Album folgt mit den gemalten Bildern).
    stickerTreffer: 3,
    // Diese Buchstaben stehen nie zusammen zur Wahl (sehen ähnlich aus oder klingen ähnlich).
    nieZusammen: ["MN", "EF", "IL", "OU", "FS"],
    // Zu diesen Buchstaben gibt es keinen Suchauftrag für zu Hause.
    ohneSuche: ["E", "I"],
    // So lange hört das Einhorn beim Nachsprechen höchstens zu (Millisekunden).
    nachsprechenMs: 4000,
    // Pause nach einer gelösten Aufgabe (Millisekunden).
    pauseMs: 700
  },
  // Suchauftrag nach der letzten Runde English, je Thema
  suchauftraege: {
    tiere:    { satz: "Can you find a toy animal?",     bild: "🧸" },
    essen:    { satz: "Can you find the milk?",         bild: "🥛" },
    familie:  { satz: "Can you give someone a hug?",    bild: "🤗" },
    anziehen: { satz: "Can you find your shoes?",       bild: "👟" }
  },

  // Schlafenszeit: Nach so vielen Runden am Tag schläft das Einhorn (0 = nie).
  // Das ist nur die Vorgabe – im Elternmenü unter „Spiel“ lässt sie sich ändern.
  rundenBisSchlafenszeit: 2,

  // ---------- Stufen Mittel und Schwer (mit Haken und X) ----------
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

  // Mischverhältnisse pro Runde für Mittel (M) und Schwer (S)
  mischung: {
    abc: { M: { buchstaben: 5, laute: 5 }, S: { buchstaben: 3, laute: 7 } },
    en:  { M: { woerter: 5, saetze: 5 },   S: { woerter: 0, saetze: 10 } }
  },
  // Feinregeln für die Auswahl
  auswahl: {
    abcSchwerLauteAusS: 5,   // bei Schwer: so viele Laute nur aus Stufe S …
    abcSchwerLauteAusM: 2,   // … und so viele aus Stufe M
    enSchwerSaetzeAusS: 6,   // bei English Schwer: Sätze aus S …
    enSchwerSaetzeAusM: 4    // … und aus M
  },

  // Einhorntraining: so oft muss eine Karte im Training richtig sein, bis sie die Liste verlässt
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
  aufhoerenSatz: "Wirklich aufhören?",
  // Ganz oben am Berg
  kroneSatz: "Hurra! Wir sind über den Wolken! {einhorn} bekommt eine Krone!",
  kroneNochmalSatz: "Wir sind über den Wolken! {einhorn} trägt eine Krone!",
  neueTourSatz: "Jetzt beginnt eine neue Bergtour!"
};
