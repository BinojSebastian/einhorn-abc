# Einhorn-ABC

Lern-Web-App für Vorschulkinder ab 4 Jahren mit zwei Spielen: **ABC** und **English**. Ein Einhorn begleitet das Kind und steigt mit jeder Runde einen Berg hinauf.

**Stand: Version 6.4.1**

| Stufe | ABC | English |
|---|---|---|
| Stufe 1 | Das ganze ABC von A bis Z. „Mmmm wie Maus! Wo ist das Mmmm?“, „E wie Esel! Wo ist das E?“ oder „Womit fängt Tiger an?“, dann einen von drei Buchstaben antippen | „Touch the cat!“, Bild antippen, „It's a cat!“ nachsprechen |
| Stufe 2 | Erste Laute (Ei, Au, Eu, Sch, St, Sp, Pf, Ch) und schwierige Buchstaben (Ä, Ö, Ü, ß, C, J, Q, V, X, Y) antippen | Wörter und Sätze nachsprechen, danach Bewertung mit Haken und X |
| Stufe 3 | Den Laut selbst sagen, zum Beispiel „le“ in Te-le-fon, danach Bewertung mit Haken und X | Längere Sätze nachsprechen, danach Bewertung mit Haken und X |

- **Übt, was noch wackelt:** Eine Runde mischt etwa sechs unsichere, zwei neue und zwei sichere Buchstaben. Steht der Name des Kindes im Elternmenü, kommen seine Buchstaben zuerst dran, C, Q, X und Y ganz zuletzt.
- **Sanfte Hilfe:** Falsche Antworten werden blass, beim zweiten Mal leuchtet die richtige. Ein Tipp aufs Einhorn wiederholt die Aufgabe, der Lautsprecher daneben erinnert daran. Bleibt es acht Sekunden still, fragt das Einhorn von selbst noch einmal.
- **Erst sprechen, dann bewerten:** Haken und X erscheinen erst, wenn das Kind gesprochen und sich selbst gehört hat. Ohne Mikrofon nach vier Sekunden.
- **Direkt ins Spiel:** Ein Tipp auf die Kachel startet, die drei Schalter „Stufe 1“ bis „Stufe 3“ darunter ändern die Stufe, das Körbchen startet das Training. Es leert sich von selbst, sobald eine Karte danach zweimal richtig war.
- **Sticker-Album:** Hat das Kind ein Bild dreimal beim ersten Tipp gefunden, klebt es als Sticker im Album. Es liegt im Trophäenregal und hat 50 Plätze: das ABC und die vier English-Themen. Neue Sticker fliegen nach der Medaille hinein, ein Tipp darauf spielt „Mmmm wie Maus!“ oder „It's a cat!“.
- **Eigene Bilder:** 44 Zeichnungen im Stil des Einhorns für alle Bilder der Stufe 1. Eigene Fotos gehen weiterhin vor.
- **Schlafenszeit:** Nach drei Runden sucht das Kind zum Abschluss ein Ding von zu Hause aus drei Bildern aus. Dann schläft das Einhorn bis zum nächsten Tag. Der Wecker-Knopf erklärt, wie ein Erwachsener es weckt.
- **Elternmenü** mit Wochenblick (was sitzt, was wackelt, ein Tipp für unterwegs) und der Seite „Was kann sie schon?“.
- **Stimmen** von ElevenLabs, je eine für Deutsch und britisches Englisch.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | die App selbst |
| `einstellungen.js` | Stufe 1, Mischung pro Runde, Schlafenszeit, Punkte, Berg-Stationen, Tipps für unterwegs, Lob und alle Sätze des Einhorns |
| `inhalte-abc.js` | alle Karten des Spiels ABC (Buchstaben, Laute, Silben, Bildwörter) |
| `inhalte-english.js` | alle Karten des Spiels English (Wörter und Sätze) |
| `assets/images/` | Einhorn, Hintergrund, Symbole und die gezeichneten Bilder (`motiv-….svg`) |
| `motive.js` | Umrisse der gezeichneten Bilder für das Sticker-Album |
| `stimmen.json`, `stimme-….bin` | aufgenommene Stimmen (Liste und Tonpakete) |
| `manifest.webmanifest` | Name und Symbol für den Home-Bildschirm |
| `sw.js` | Service Worker: macht die App offline nutzbar |
| `icon-180.png`, `icon-512.png` | App-Symbol |
| `logo-einhorn-abc.png` | Logo mit Schriftzug (optional, z. B. zum Ausdrucken) |
| `SCHRIFT-LIZENZ.txt`, `STIMMEN-LIZENZ.txt` | Lizenzen der Schulschrift und der Stimmen |
| `README.md`, `LERNINHALTE.md`, `ENTSCHEIDUNGEN.md` | Anleitung, Prüfung der Lerninhalte, alle Entscheidungen (optional hochladen) |

## Inhalte bearbeiten

1. Auf GitHub im Repository die Datei anklicken (`inhalte-abc.js`, `inhalte-english.js` oder `einstellungen.js`).
2. Oben rechts auf den **Stift** („Edit this file“) tippen, ändern, unten **Commit changes**.
3. Die App auf dem iPad einmal ganz schließen und **mit Internet** neu öffnen. Die App lädt diese Dateien jedes Mal frisch, `CACHE_VERSION` muss dafür nicht erhöht werden. (GitHub Pages braucht nach dem Speichern manchmal 1–2 Minuten.)

Oben in jeder Datei steht, wie eine Karte aufgebaut ist, mit Beispiel. Wichtig: Texte in `"Anführungszeichen"`, zwischen zwei Einträgen ein Komma, bestehende `id`s nicht ändern.

**Ein anderes Bild:** Statt eines Emojis kann auch der Pfad einer Bilddatei stehen, zum Beispiel `"assets/images/motiv-maus.svg"`. Bilder ohne Umriss in `motive.js` bekommen im Album einen runden Sticker.

**Tippfehler sind kein Drama:** Steckt ein Fehler in einer Datei, spielt die App mit der zuletzt funktionierenden Fassung weiter und zeigt kurz einen Hinweis. Unter **Elternmenü › Bibliothek › Inhaltsdateien** steht dann, in welcher Datei und Zeile der Fehler steckt. Fehlerhafte einzelne Karten werden übersprungen und dort ebenfalls aufgelistet.

**Neue Wörter haben noch keine Aufnahme.** Die App bleibt dort stumm und listet den Text im Elternmenü unter **Töne & Stimmen** auf. Dort könnt ihr ihn selbst einsprechen. Für den ganzen Satz neuer Aufnahmen braucht es neue Dateien `stimmen.json` und `stimme-….bin`.

## Auf GitHub Pages veröffentlichen

1. Auf [github.com](https://github.com) anmelden, oben rechts **+ › New repository**.
2. Name z. B. `einhorn-abc`, Sichtbarkeit **Public**, **Create repository**.
3. Auf der leeren Seite **uploading an existing file** wählen, alle Dateien hineinziehen und **Commit changes** klicken.
4. Im Repository **Settings › Pages**: unter *Build and deployment* bei *Source* **Deploy from a branch** wählen, Branch **main** und Ordner **/ (root)**, dann **Save**.
5. Nach 1–2 Minuten ist die App erreichbar unter `https://DEIN-NAME.github.io/einhorn-abc/`.

## Neue Version einspielen

1. Vorher in der App hinter dem Zahnrad **Sichern & Neu anfangen › Sicherung erstellen**.
2. Die neuen Dateien im Repository hochladen (gleiche Namen werden ersetzt) und **Commit changes** klicken. Nicht mehr gebrauchte Dateien (z. B. alte `stimme-….bin`) löschen.
3. Auf dem Gerät die App mit Internet öffnen. Seit Version 5 lädt sie sich nach einem Update von selbst einmal neu; falls nicht: App ganz schließen (vom unteren Rand hochwischen und die App nach oben wegschieben) und wieder öffnen. Unten im Elternmenü steht, welche Version läuft.

Spielstand, Einstellungen und eigene Karten bleiben dabei erhalten.

## Auf iPad oder iPhone aufs Home-Bildschirm legen

Wichtig: Apple erlaubt die **Spracherkennung nicht in Home-Bildschirm-Web-Apps**, nur im normalen Safari-Tab. Deshalb gibt es zwei Wege:

**Mit Spracherkennung (empfohlen, ab iPadOS/iOS 26):**
1. Die Adresse in **Safari** öffnen.
2. **Teilen** (Quadrat mit Pfeil) › **Zum Home-Bildschirm**.
3. Den Schalter **„Als Web-App öffnen“ ausschalten** und **Hinzufügen**.
4. Das Einhorn-Symbol öffnet die App jetzt in Safari – mit Spracherkennung und auch offline.

**Ohne Spracherkennung (Vollbild ohne Safari-Leiste):** wie oben, aber „Als Web-App öffnen“ eingeschaltet lassen. Dann bewertet ein Erwachsener mit Haken und X.

Einmal auf den Bildschirm tippen, damit Ton und Sprache freigeschaltet werden.

## Elternmenü

Das Zahnrad öffnet die Übersicht. Oben steht der **Wochenblick**: Runden in den letzten sieben Tagen, was neu sitzt, was noch wackelt und jeden Tag ein Tipp für unterwegs. Darunter:

- **Was kann sie schon?**: Stand für das ganze ABC, 18 Laute und schwierige Buchstaben und 24 englische Wörter, Runden heute und in den letzten sieben Tagen, die schwersten Karten.
- **Spiel**: Schlafenszeit (1 bis 5 Runden oder aus), Einhorn wecken, Nachsprechen aufnehmen, Namen, Lob vorlesen, Spracherkennung (ABC auf Stufe 3, English auf Stufe 2 und 3).
- **Töne & Stimmen**: fehlende Aufnahmen selbst einsprechen, Töne und Musik.
- **Bibliothek**: alle Karten (ausblenden, eigene Fotos, anhören, einsprechen) und neue Karten für Stufe 2 und 3.
- **Fortschritt**: Berg, Einhorntraining und Trophäen zurücksetzen, Stand des Sticker-Albums. Sticker bleiben dabei immer erhalten.
- **Sichern & Neu anfangen**: Sicherung erstellen und laden, Einhorn neu kennenlernen, alles zurücksetzen. Nach sieben Tagen erinnert die App an eine neue Sicherung.

## Stimmen und Mikrofon

- Je eine Stimme für Deutsch und britisches Englisch, aufgenommen mit ElevenLabs. 820 Aufnahmen, alle offline.
- Seit Version 6.2 sind auch die Fragen („Womit fängt Tiger an?“, „Welcher Laut steckt in Löwe?“) und der Weck-Satz aufgenommen. Es fehlt keine Aufnahme mehr.
- Selbst Eingesprochenes bleibt auf dem Gerät und geht in die Sicherung.
- Aufgenommen wird im Spiel English und beim ABC auf Stufe 3: höchstens ein paar Sekunden, einmal abgespielt, dann gelöscht. Nichts davon wird bewertet, gespeichert oder verschickt. Ohne Mikrofon wartet das Einhorn vier Sekunden.
- Damit Safari nicht jedes Mal nach dem Mikrofon fragt: in der Adresszeile das Seitenmenü öffnen, dann **Website-Einstellungen › Mikrofon › Erlauben**.
- Hinweise zur Nutzung in `STIMMEN-LIZENZ.txt`.

## Spracherkennung

- Standard: aus. Gilt nur, wo mit Haken und X bewertet wird. Einschalten unter **Elternmenü › Spiel › Spracherkennung**. Dort zeigt die App auch, ob sie auf diesem Gerät funktioniert, und bietet einen **Mikrofon-Test**.
- Funktioniert nur im **Safari-Tab** (siehe oben), mit Internet und eingeschalteter Diktierfunktion (iPad-Einstellungen › Allgemein › Tastatur › Diktierfunktion).
- Safari schickt dabei Sprachaufnahmen zur Auswertung an Apple. Alle anderen Daten bleiben auf dem Gerät.

## Testmodus

Mit `?test` hinter der Adresse (z. B. `…/einhorn-abc/index.html?test`) erscheint unten links ein 🧪-Knopf. Damit lassen sich Runden mit 10, 8, 6 oder 3 Treffern simulieren, neue Sticker einkleben, der nächste Tag vorspulen und der Speicher löschen.

## Melodien

Start-Jingle, Melodien der Belohnungsszenen und der Berg-Stationen stehen im Block **MELODIEN** in `index.html` in einer einfachen Notenschrift.

## Schrift

Die Lernbuchstaben nutzen die freie Schulschrift **Playwrite DE Grund** (nach der Grundschrift), eingebettet in `index.html`, nur mit den nötigen Zeichen. Copyright 2023 The Playwrite Project Authors (https://github.com/TypeTogether/Playwrite), Lizenz: SIL Open Font License 1.1 (siehe `SCHRIFT-LIZENZ.txt`).
