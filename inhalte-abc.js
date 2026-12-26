/* =====================================================================
   INHALTE ABC – alle Karten des Spiels ABC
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

   AUFBAU EINER KARTE
   id      eindeutiger Name der Karte (nie doppelt; bei neuen Karten einfach
           einen neuen erfinden, z. B. "b-a2"). Bitte bestehende ids nicht
           ändern – daran hängen Einhorntraining und eigene Fotos.
   stufe   "E" = Einfach: das ganze ABC von A bis Z, das Kind tippt allein
           "M" = Mittel: Laute (Ei, Sch …) und schwierige Buchstaben, auch zum Tippen
           "S" = Schwer: das Kind sagt den Laut, ihr bewertet mit Haken und X
   mittel  true = der Buchstabe kommt zusätzlich auf Mittel dran (C J Q V X Y)
   typ "buchstabe": zeichen (Großbuchstabe), laut (Lautform), name (Buchstaben-
           name; beides nur für die Spracherkennung, wird nie vorgelesen),
           woerter (Bildwörter)
   typ "laut":      zeichen (Laut, Silbe oder Silbenwort mit | als Silben-
           grenze, z. B. "Ma|ma"), art ("verbindung", "silbe", "silbenwort"),
           erkennung (optional, für die Spracherkennung)
   woerter Liste aus ["Bildwort", "Bild"]. Das Bildwort liest die App vor.
   anker   nur bei den Buchstaben der Stufe Einfach: das feste Bildwort dazu.
           Es muss in woerter stehen und mit dem Buchstaben beginnen. Mehrere
           sind möglich: ["Xylofon", "Taxi"] nimmt das erste, das aufgenommen ist.
           Bei den lang ziehbaren Lauten (einstellungen.js › dehnbar) heißt die
           Aufgabe „Mmmm wie Maus! Wo ist das Mmmm?“, bei allen anderen
           „Tiger! Womit fängt Tiger an?“. Fehlt eine Aufnahme, könnt ihr sie im
           Elternmenü unter „Bibliothek“ mit 🎙️ selbst einsprechen.
   extra   weitere akzeptierte Antworten (optional)

   BEISPIEL – neues Bildwort zu M hinzufügen:
     woerter: [["Maus", "🐭"], ["Mond", "🌙"], ["Möhre", "🥕"]]

   Stufen seit Version 6.1:
     Einfach = das ganze ABC, A bis Z
     Mittel  = erste Laute (Ei Au Eu Sch St Sp Pf Ch) und schwierige
               Buchstaben (Ä Ö Ü ß C J Q V X Y)
     Schwer  = Silben und Laute sprechen, z. B. „le“ in Te-le-fon
   Ein Bild ist ein Emoji oder eine Bilddatei ("assets/images/….svg").
   ===================================================================== */
var INHALTE_ABC = [

  /* ---------- ABC: Buchstaben – Einfach, Selbstlaute und lang ziehbare Laute ---------- */
  { id: "b-a", teil: "de", typ: "buchstabe", zeichen: "A", stufe: "E", laut: "a", name: "a", anker: "Ameise",
    woerter: [["Affe", "🐒"], ["Ameise", "🐜"], ["Ananas", "🍍"], ["Apfel", "🍎"]] },
  { id: "b-e", teil: "de", typ: "buchstabe", zeichen: "E", stufe: "E", laut: "e", name: "e", anker: "Esel",
    woerter: [["Esel", "🫏"], ["Ente", "🦆"], ["Elefant", "🐘"], ["Engel", "👼"]] },
  { id: "b-i", teil: "de", typ: "buchstabe", zeichen: "I", stufe: "E", laut: "i", name: "i", anker: "Igel",
    woerter: [["Igel", "🦔"], ["Insel", "🏝️"]] },
  { id: "b-o", teil: "de", typ: "buchstabe", zeichen: "O", stufe: "E", laut: "o", name: "o", anker: "Oma",
    woerter: [["Ohr", "👂"], ["Oma", "👵"], ["Opa", "👴"]] },
  { id: "b-u", teil: "de", typ: "buchstabe", zeichen: "U", stufe: "E", laut: "u", name: "u", anker: "Ufo",
    woerter: [["Uhr", "⌚"], ["Ufo", "🛸"], ["Unterhose", "🩲"]] },
  { id: "b-m", teil: "de", typ: "buchstabe", zeichen: "M", stufe: "E", laut: "m", name: "em", anker: "Maus",
    woerter: [["Maus", "🐭"], ["Mond", "🌙"], ["Milch", "🥛"], ["Mund", "👄"]] },
  { id: "b-l", teil: "de", typ: "buchstabe", zeichen: "L", stufe: "E", laut: "l", name: "el", anker: "Löwe",
    woerter: [["Löwe", "🦁"], ["Lama", "🦙"], ["Lolli", "🍭"], ["Löffel", "🥄"]] },
  { id: "b-s", teil: "de", typ: "buchstabe", zeichen: "S", stufe: "E", laut: "s", name: "es", anker: "Sonne",
    woerter: [["Sonne", "☀️"], ["Socke", "🧦"], ["Sofa", "🛋️"], ["Salat", "🥗"]] },
  { id: "b-n", teil: "de", typ: "buchstabe", zeichen: "N", stufe: "E", laut: "n", name: "en", anker: "Nase",
    woerter: [["Nase", "👃"], ["Nest", "🪺"], ["Nudeln", "🍝"], ["Nilpferd", "🦛"]] },
  { id: "b-r", teil: "de", typ: "buchstabe", zeichen: "R", stufe: "E", laut: "r", name: "er", anker: "Rakete",
    woerter: [["Rakete", "🚀"], ["Regenbogen", "🌈"], ["Roboter", "🤖"]] },
  { id: "b-f", teil: "de", typ: "buchstabe", zeichen: "F", stufe: "E", laut: "f", name: "ef", anker: "Fisch",
    woerter: [["Fisch", "🐟"], ["Fuchs", "🦊"], ["Fee", "🧚"], ["Feuer", "🔥"]] },

  /* ---------- ABC: Buchstaben – Einfach, alle anderen ---------- */
  { id: "b-t", teil: "de", typ: "buchstabe", zeichen: "T", stufe: "E", laut: "t", name: "te", anker: "Tiger",
    woerter: [["Tiger", "🐯"], ["Tomate", "🍅"], ["Torte", "🎂"], ["Teddy", "🧸"]] },
  { id: "b-d", teil: "de", typ: "buchstabe", zeichen: "D", stufe: "E", laut: "d", name: "de", anker: "Dino",
    woerter: [["Dino", "🦕"], ["Delfin", "🐬"], ["Dose", "🥫"], ["Dusche", "🚿"]] },
  { id: "b-p", teil: "de", typ: "buchstabe", zeichen: "P", stufe: "E", laut: "p", name: "pe", anker: "Pinguin",
    woerter: [["Pinguin", "🐧"], ["Pizza", "🍕"], ["Pilz", "🍄"], ["Panda", "🐼"]] },
  { id: "b-k", teil: "de", typ: "buchstabe", zeichen: "K", stufe: "E", laut: "k", name: "ka", anker: "Katze",
    woerter: [["Katze", "🐱"], ["Kuh", "🐮"], ["Käse", "🧀"], ["Keks", "🍪"], ["Kuchen", "🍰"]] },
  { id: "b-b", teil: "de", typ: "buchstabe", zeichen: "B", stufe: "E", laut: "b", name: "be", anker: "Banane",
    woerter: [["Banane", "🍌"], ["Bär", "🐻"], ["Biene", "🐝"], ["Buch", "📖"], ["Ball", "🏀"]] },
  { id: "b-g", teil: "de", typ: "buchstabe", zeichen: "G", stufe: "E", laut: "g", name: "ge", anker: "Gurke",
    woerter: [["Gans", "🪿"], ["Gabel", "🍴"], ["Gurke", "🥒"], ["Gitarre", "🎸"]] },
  { id: "b-h", teil: "de", typ: "buchstabe", zeichen: "H", stufe: "E", laut: "h", name: "ha", anker: "Hund",
    woerter: [["Haus", "🏠"], ["Hund", "🐶"], ["Herz", "❤️"], ["Hase", "🐰"]] },
  { id: "b-w", teil: "de", typ: "buchstabe", zeichen: "W", stufe: "E", laut: "w", name: "we", anker: "Wolke",
    woerter: [["Wal", "🐳"], ["Wolke", "☁️"], ["Wurm", "🪱"], ["Wolf", "🐺"]] },
  { id: "b-z", teil: "de", typ: "buchstabe", zeichen: "Z", stufe: "E", laut: "ts", name: "zett", anker: "Zebra",
    woerter: [["Zebra", "🦓"], ["Zahn", "🦷"], ["Zitrone", "🍋"], ["Zug", "🚂"]] },

  /* ---------- ABC: Schwierige Buchstaben – C bis Y auf Einfach und Mittel, Ä Ö Ü ß nur Mittel ---------- */
  { id: "b-c", teil: "de", typ: "buchstabe", zeichen: "C", stufe: "E", mittel: true, laut: "k", name: ["ce", "tse"], anker: "Computer",
    woerter: [["Computer", "💻"], ["Cowboy", "🤠"], ["Clown", "🤡"]] },
  { id: "b-j", teil: "de", typ: "buchstabe", zeichen: "J", stufe: "E", mittel: true, laut: "j", name: "jot", anker: "Jacke",
    woerter: [["Jacke", "🧥"], ["Jo-Jo", "🪀"], ["Junge", "👦"]] },
  { id: "b-q", teil: "de", typ: "buchstabe", zeichen: "Q", stufe: "E", mittel: true, laut: "kw", name: "ku", anker: "Qualle",
    woerter: [["Qualle", "🪼"], ["Quadrat", "🟪"]] },
  { id: "b-v", teil: "de", typ: "buchstabe", zeichen: "V", stufe: "E", mittel: true, laut: ["f", "w"], name: "fau", anker: "Vogel",
    woerter: [["Vogel", "assets/images/motiv-vogel.svg", "f"], ["Vulkan", "🌋", "w"], ["Vase", "🏺", "w"]] },
  { id: "b-x", teil: "de", typ: "buchstabe", zeichen: "X", stufe: "E", mittel: true, laut: "ks", name: "ix", anker: ["Xylofon", "Taxi"],
    woerter: [["Xylofon", "assets/images/motiv-xylofon.svg"], ["Taxi", "🚕"], ["Hexe", "🧙‍♀️"]] },
  { id: "b-y", teil: "de", typ: "buchstabe", zeichen: "Y", stufe: "E", mittel: true, laut: ["j", "i", "ü"], name: "ypsilon", anker: "Yoga",
    woerter: [["Yoga", "🧘", "j"], ["Baby", "👶", "i"]] },
  { id: "b-ae", teil: "de", typ: "buchstabe", zeichen: "Ä", stufe: "M", laut: "ä", name: "ä",
    woerter: [["Äpfel", "🍎🍎"], ["Käfer", "🐞"], ["Bär", "🐻"]] },
  { id: "b-oe", teil: "de", typ: "buchstabe", zeichen: "Ö", stufe: "M", laut: "ö", name: "ö",
    woerter: [["Löwe", "🦁"], ["Flöte", "🪈"]] },
  { id: "b-ue", teil: "de", typ: "buchstabe", zeichen: "Ü", stufe: "M", laut: "ü", name: "ü",
    woerter: [["Tür", "🚪"], ["Würfel", "🎲"], ["Hütte", "🛖"]] },
  { id: "b-ss", teil: "de", typ: "buchstabe", zeichen: "ß", stufe: "M", laut: "s", name: "eszett",
    woerter: [["Fuß", "🦶"]] },

  /* ---------- ABC: Laute – die ersten auf Mittel (Ei Au Eu Sch St Sp Pf Ch), der Rest Schwer ---------- */
  { id: "v-ei", teil: "de", typ: "laut", art: "verbindung", zeichen: "ei", stufe: "M", erkennung: ["ei", "ai"],
    woerter: [["Eis", "🍦"], ["Ei", "🥚"], ["Eimer", "🪣"], ["Eichhörnchen", "🐿️"]] },
  { id: "v-au", teil: "de", typ: "laut", art: "verbindung", zeichen: "au", stufe: "M", erkennung: ["au"],
    woerter: [["Auto", "🚗"], ["Auge", "👁️"], ["Maus", "🐭"], ["Haus", "🏠"]] },
  { id: "v-eu", teil: "de", typ: "laut", art: "verbindung", zeichen: "eu", stufe: "M", erkennung: ["eu", "oi"],
    woerter: [["Eule", "🦉"], ["Euro", "💶"], ["Feuer", "🔥"]] },
  { id: "v-aeu", teil: "de", typ: "laut", art: "verbindung", zeichen: "äu", stufe: "S", erkennung: ["äu", "eu", "oi"],
    woerter: [["Bäume", "🌳🌳"], ["Mäuse", "🐭🐭"], ["Häuser", "🏠🏠"]] },
  { id: "v-ie", teil: "de", typ: "laut", art: "verbindung", zeichen: "ie", stufe: "S", erkennung: ["ie", "i"],
    woerter: [["Biene", "🐝"], ["Brief", "✉️"], ["Ziege", "🐐"], ["Fliege", "🪰"]] },
  { id: "v-sch", teil: "de", typ: "laut", art: "verbindung", zeichen: "sch", stufe: "M", erkennung: ["sch"],
    woerter: [["Schaf", "🐑"], ["Schnecke", "🐌"], ["Schere", "✂️"], ["Schuh", "👟"], ["Schiff", "🚢"]] },
  { id: "v-ch", teil: "de", typ: "laut", art: "verbindung", zeichen: "ch", stufe: "M", erkennung: ["ch", "ach"],
    woerter: [["Buch", "📖"], ["Kuchen", "🍰"], ["Drache", "🐉"]] },
  { id: "v-st", teil: "de", typ: "laut", art: "verbindung", zeichen: "st", stufe: "M", erkennung: ["st", "scht"],
    woerter: [["Stern", "⭐"], ["Stuhl", "🪑"], ["Stift", "✏️"], ["Stein", "🪨"]] },
  { id: "v-sp", teil: "de", typ: "laut", art: "verbindung", zeichen: "sp", stufe: "M", erkennung: ["sp", "schp"],
    woerter: [["Spinne", "🕷️"], ["Spiegel", "🪞"]] },
  { id: "v-pf", teil: "de", typ: "laut", art: "verbindung", zeichen: "pf", stufe: "M", erkennung: ["pf"],
    woerter: [["Pferd", "🐴"], ["Pfanne", "🍳"], ["Apfel", "🍎"]] },
  { id: "v-ng", teil: "de", typ: "laut", art: "verbindung", zeichen: "ng", stufe: "S", erkennung: ["ng"],
    woerter: [["Ring", "💍"], ["Schlange", "🐍"], ["Zunge", "👅"]] },
  { id: "v-nk", teil: "de", typ: "laut", art: "verbindung", zeichen: "nk", stufe: "S", erkennung: ["nk"],
    woerter: [["Geschenk", "🎁"], ["Anker", "⚓"]] },
  { id: "v-ck", teil: "de", typ: "laut", art: "verbindung", zeichen: "ck", stufe: "S", erkennung: ["ck", "k"],
    woerter: [["Socke", "🧦"], ["Schnecke", "🐌"], ["Jacke", "🧥"], ["Glocke", "🔔"]] },

  /* ---------- ABC: Silben zum Sprechen – Schwer ---------- */
  { id: "s-ma", teil: "de", typ: "laut", art: "silbe", zeichen: "ma", stufe: "S", woerter: [["Maler", "🧑‍🎨"], ["Magnet", "🧲"]] },
  { id: "s-me", teil: "de", typ: "laut", art: "silbe", zeichen: "me", stufe: "S", woerter: [["Melone", "🍉"], ["Meer", "🌊"]] },
  { id: "s-mi", teil: "de", typ: "laut", art: "silbe", zeichen: "mi", stufe: "S", woerter: [["Mikrofon", "🎤"], ["Milch", "🥛"]] },
  { id: "s-mo", teil: "de", typ: "laut", art: "silbe", zeichen: "mo", stufe: "S", woerter: [["Motorrad", "🏍️"], ["Mond", "🌙"]] },
  { id: "s-mu", teil: "de", typ: "laut", art: "silbe", zeichen: "mu", stufe: "S", woerter: [["Musik", "🎵"], ["Muschel", "🐚"]] },
  { id: "s-la", teil: "de", typ: "laut", art: "silbe", zeichen: "la", stufe: "S", woerter: [["Lama", "🦙"], ["Laterne", "🏮"]] },
  { id: "s-le", teil: "de", typ: "laut", art: "silbe", zeichen: "le", stufe: "S", woerter: [["Leopard", "🐆"]] },
  { id: "s-li", teil: "de", typ: "laut", art: "silbe", zeichen: "li", stufe: "S", woerter: [["Lineal", "📏"]] },
  { id: "s-lo", teil: "de", typ: "laut", art: "silbe", zeichen: "lo", stufe: "S", woerter: [["Lolli", "🍭"], ["Lok", "🚂"]] },
  { id: "s-lu", teil: "de", typ: "laut", art: "silbe", zeichen: "lu", stufe: "S", woerter: [["Lupe", "🔍"], ["Luftballon", "🎈"]] },
  { id: "s-sa", teil: "de", typ: "laut", art: "silbe", zeichen: "sa", stufe: "S", woerter: [["Salat", "🥗"], ["Saft", "🧃"]] },
  { id: "s-se", teil: "de", typ: "laut", art: "silbe", zeichen: "se", stufe: "S", woerter: [["Seehund", "🦭"], ["Segelboot", "⛵"]] },
  { id: "s-si", teil: "de", typ: "laut", art: "silbe", zeichen: "si", stufe: "S", woerter: [["Sirene", "🚨"]] },
  { id: "s-so", teil: "de", typ: "laut", art: "silbe", zeichen: "so", stufe: "S", woerter: [["Sofa", "🛋️"], ["Sonne", "☀️"]] },
  { id: "s-su", teil: "de", typ: "laut", art: "silbe", zeichen: "su", stufe: "S", woerter: [["Suppe", "🍲"], ["Sushi", "🍣"]] },
  { id: "s-na", teil: "de", typ: "laut", art: "silbe", zeichen: "na", stufe: "S", woerter: [["Nase", "👃"], ["Nadel", "🪡"]] },
  { id: "s-ne", teil: "de", typ: "laut", art: "silbe", zeichen: "ne", stufe: "S", woerter: [["Nest", "🪺"], ["Nebel", "🌫️"]] },
  { id: "s-ni", teil: "de", typ: "laut", art: "silbe", zeichen: "ni", stufe: "S", woerter: [["Nilpferd", "🦛"]] },
  { id: "s-no", teil: "de", typ: "laut", art: "silbe", zeichen: "no", stufe: "S", woerter: [["Noten", "🎶"]] },
  { id: "s-nu", teil: "de", typ: "laut", art: "silbe", zeichen: "nu", stufe: "S", woerter: [["Nudeln", "🍝"], ["Nuss", "🥜"]] },
  { id: "s-ra", teil: "de", typ: "laut", art: "silbe", zeichen: "ra", stufe: "S", woerter: [["Rakete", "🚀"], ["Radio", "📻"]] },
  { id: "s-re", teil: "de", typ: "laut", art: "silbe", zeichen: "re", stufe: "S", woerter: [["Regen", "🌧️"], ["Regenbogen", "🌈"]] },
  { id: "s-ri", teil: "de", typ: "laut", art: "silbe", zeichen: "ri", stufe: "S", woerter: [["Ring", "💍"]] },
  { id: "s-ro", teil: "de", typ: "laut", art: "silbe", zeichen: "ro", stufe: "S", woerter: [["Roboter", "🤖"]] },
  { id: "s-ru", teil: "de", typ: "laut", art: "silbe", zeichen: "ru", stufe: "S", woerter: [["Rucksack", "🎒"]] },
  { id: "s-fa", teil: "de", typ: "laut", art: "silbe", zeichen: "fa", stufe: "S", woerter: [["Fahne", "🚩"], ["Fahrrad", "🚲"]] },
  { id: "s-fe", teil: "de", typ: "laut", art: "silbe", zeichen: "fe", stufe: "S", woerter: [["Feder", "🪶"], ["Fee", "🧚"]] },
  { id: "s-fi", teil: "de", typ: "laut", art: "silbe", zeichen: "fi", stufe: "S", woerter: [["Fisch", "🐟"], ["Finger", "☝️"]] },
  { id: "s-fo", teil: "de", typ: "laut", art: "silbe", zeichen: "fo", stufe: "S", woerter: [["Foto", "📷"]] },
  { id: "s-fu", teil: "de", typ: "laut", art: "silbe", zeichen: "fu", stufe: "S", woerter: [["Fuchs", "🦊"], ["Fußball", "⚽"]] },

  /* ---------- ABC: Silben mit Stopp-Lauten und H W Z – Schwer ---------- */
  { id: "s-ta", teil: "de", typ: "laut", art: "silbe", zeichen: "ta", stufe: "S", woerter: [["Tasse", "☕"], ["Taxi", "🚕"]] },
  { id: "s-te", teil: "de", typ: "laut", art: "silbe", zeichen: "te", stufe: "S", woerter: [["Telefon", "☎️"], ["Teddy", "🧸"]] },
  { id: "s-ti", teil: "de", typ: "laut", art: "silbe", zeichen: "ti", stufe: "S", woerter: [["Tiger", "🐯"]] },
  { id: "s-to", teil: "de", typ: "laut", art: "silbe", zeichen: "to", stufe: "S", woerter: [["Tomate", "🍅"], ["Torte", "🎂"]] },
  { id: "s-tu", teil: "de", typ: "laut", art: "silbe", zeichen: "tu", stufe: "S", woerter: [["Tulpe", "🌷"], ["Turm", "🗼"]] },
  { id: "s-di", teil: "de", typ: "laut", art: "silbe", zeichen: "di", stufe: "S", woerter: [["Dino", "🦕"]] },
  { id: "s-do", teil: "de", typ: "laut", art: "silbe", zeichen: "do", stufe: "S", woerter: [["Dose", "🥫"], ["Donut", "🍩"]] },
  { id: "s-du", teil: "de", typ: "laut", art: "silbe", zeichen: "du", stufe: "S", woerter: [["Dusche", "🚿"]] },
  { id: "s-pa", teil: "de", typ: "laut", art: "silbe", zeichen: "pa", stufe: "S", woerter: [["Paket", "📦"], ["Panda", "🐼"]] },
  { id: "s-pi", teil: "de", typ: "laut", art: "silbe", zeichen: "pi", stufe: "S", woerter: [["Pilot", "🧑‍✈️"], ["Pizza", "🍕"]] },
  { id: "s-po", teil: "de", typ: "laut", art: "silbe", zeichen: "po", stufe: "S", woerter: [["Pony", "🐴"], ["Pommes", "🍟"]] },
  { id: "s-ka", teil: "de", typ: "laut", art: "silbe", zeichen: "ka", stufe: "S", woerter: [["Kamel", "🐫"], ["Katze", "🐱"]] },
  { id: "s-ko", teil: "de", typ: "laut", art: "silbe", zeichen: "ko", stufe: "S", woerter: [["Koala", "🐨"], ["Koffer", "🧳"]] },
  { id: "s-ku", teil: "de", typ: "laut", art: "silbe", zeichen: "ku", stufe: "S", woerter: [["Kuh", "🐮"], ["Kuchen", "🍰"]] },
  { id: "s-ba", teil: "de", typ: "laut", art: "silbe", zeichen: "ba", stufe: "S", woerter: [["Banane", "🍌"], ["Baby", "👶"]] },
  { id: "s-bi", teil: "de", typ: "laut", art: "silbe", zeichen: "bi", stufe: "S", woerter: [["Biene", "🐝"], ["Birne", "🍐"]] },
  { id: "s-bu", teil: "de", typ: "laut", art: "silbe", zeichen: "bu", stufe: "S", woerter: [["Bus", "🚌"], ["Buch", "📖"]] },
  { id: "s-ga", teil: "de", typ: "laut", art: "silbe", zeichen: "ga", stufe: "S", woerter: [["Gabel", "🍴"], ["Gans", "🪿"]] },
  { id: "s-go", teil: "de", typ: "laut", art: "silbe", zeichen: "go", stufe: "S", woerter: [["Gorilla", "🦍"]] },
  { id: "s-ha", teil: "de", typ: "laut", art: "silbe", zeichen: "ha", stufe: "S", woerter: [["Hase", "🐰"], ["Hahn", "🐓"]] },
  { id: "s-ho", teil: "de", typ: "laut", art: "silbe", zeichen: "ho", stufe: "S", woerter: [["Hose", "👖"], ["Honig", "🍯"]] },
  { id: "s-hu", teil: "de", typ: "laut", art: "silbe", zeichen: "hu", stufe: "S", woerter: [["Hut", "👒"], ["Huhn", "🐔"]] },
  { id: "s-wa", teil: "de", typ: "laut", art: "silbe", zeichen: "wa", stufe: "S", woerter: [["Wal", "🐳"], ["Wasser", "💧"]] },
  { id: "s-wi", teil: "de", typ: "laut", art: "silbe", zeichen: "wi", stufe: "S", woerter: [["Wind", "🌬️"]] },
  { id: "s-wo", teil: "de", typ: "laut", art: "silbe", zeichen: "wo", stufe: "S", woerter: [["Wolke", "☁️"], ["Wolle", "🧶"]] },
  { id: "s-ze", teil: "de", typ: "laut", art: "silbe", zeichen: "ze", stufe: "S", woerter: [["Zebra", "🦓"]] },
  { id: "s-zi", teil: "de", typ: "laut", art: "silbe", zeichen: "zi", stufe: "S", woerter: [["Zirkus", "🎪"], ["Zitrone", "🍋"]] },
  { id: "s-zu", teil: "de", typ: "laut", art: "silbe", zeichen: "zu", stufe: "S", woerter: [["Zug", "🚂"]] },

  /* ---------- ABC: Silben mit Selbstlaut vorne (wie auf den Leseblättern) ---------- */
  { id: "s-am", teil: "de", typ: "laut", art: "silbe", zeichen: "am", stufe: "S", woerter: [["Ampel", "🚦"]] },
  { id: "s-an", teil: "de", typ: "laut", art: "silbe", zeichen: "an", stufe: "S", woerter: [["Anker", "⚓"]] },
  { id: "s-in", teil: "de", typ: "laut", art: "silbe", zeichen: "in", stufe: "S", woerter: [["Insel", "🏝️"]] },
  { id: "s-es", teil: "de", typ: "laut", art: "silbe", zeichen: "es", stufe: "S", woerter: [["Essen", "🍽️"]] },
  { id: "s-os", teil: "de", typ: "laut", art: "silbe", zeichen: "os", stufe: "S", woerter: [["Ostern", "🐣"]] },

  /* ---------- ABC: Silbenwörter – Schwer: eine Silbe ist dran, z. B. „le“ in Te-le-fon ---------- */
  { id: "w-mama", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ma|ma", stufe: "S", woerter: [["Mama", "👩"]] },
  { id: "w-oma",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "O|ma",  stufe: "S", woerter: [["Oma", "👵"]] },
  { id: "w-opa",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "O|pa",  stufe: "S", woerter: [["Opa", "👴"]] },
  { id: "w-lama", teil: "de", typ: "laut", art: "silbenwort", zeichen: "La|ma", stufe: "S", woerter: [["Lama", "🦙"]] },
  { id: "w-sofa", teil: "de", typ: "laut", art: "silbenwort", zeichen: "So|fa", stufe: "S", woerter: [["Sofa", "🛋️"]] },
  { id: "w-nase", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Na|se", stufe: "S", woerter: [["Nase", "👃"]] },
  { id: "w-hose", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ho|se", stufe: "S", woerter: [["Hose", "👖"]] },
  { id: "w-dose", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Do|se", stufe: "S", woerter: [["Dose", "🥫"]] },
  { id: "w-hase", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ha|se", stufe: "S", woerter: [["Hase", "🐰"]] },
  { id: "w-rabe", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ra|be", stufe: "S", woerter: [["Rabe", "🐦‍⬛"]] },
  { id: "w-gabel", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ga|bel", stufe: "S", woerter: [["Gabel", "🍴"]] },
  { id: "w-nadel", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Na|del", stufe: "S", woerter: [["Nadel", "🪡"]] },
  { id: "w-feder", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Fe|der", stufe: "S", woerter: [["Feder", "🪶"]] },
  { id: "w-kamel", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ka|mel", stufe: "S", woerter: [["Kamel", "🐫"]] },

  /* ---------- ABC: Silbenwörter mit drei Silben – Schwer ---------- */
  { id: "w-taxi",    teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ta|xi",      stufe: "S", woerter: [["Taxi", "🚕"]] },
  { id: "w-rakete",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ra|ke|te",   stufe: "S", woerter: [["Rakete", "🚀"]] },
  { id: "w-tomate",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "To|ma|te",   stufe: "S", woerter: [["Tomate", "🍅"]] },
  { id: "w-banane",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ba|na|ne",   stufe: "S", woerter: [["Banane", "🍌"]] },
  { id: "w-melone",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "Me|lo|ne",   stufe: "S", woerter: [["Melone", "🍉"]] },
  { id: "w-roboter", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ro|bo|ter",  stufe: "S", woerter: [["Roboter", "🤖"]] },
  { id: "w-telefon", teil: "de", typ: "laut", art: "silbenwort", zeichen: "Te|le|fon",  stufe: "S", woerter: [["Telefon", "☎️"]] },
  { id: "w-kamera",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "Ka|me|ra",   stufe: "S", woerter: [["Kamera", "📷"]] },
  { id: "w-ananas",  teil: "de", typ: "laut", art: "silbenwort", zeichen: "A|na|nas",   stufe: "S", woerter: [["Ananas", "🍍"]] },
];
