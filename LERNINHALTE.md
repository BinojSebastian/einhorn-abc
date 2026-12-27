# Einhorn-ABC – Prüfung der Lerninhalte

Stand: 27. Dezember 2026 (Version 6.4.1) · geprüft für Kinder von 4 bis 6 Jahren · Quellen am Ende

## Kurzfazit

Die Stufen heißen seit Version 6.4 **Stufe 1**, **Stufe 2** und **Stufe 3** (vorher Einfach, Mittel, Schwer).

- **Lautieren statt Buchstabennamen, Anlaute hören, Silben**: Das passt zu dem, was Vorschulprogramme in Deutschland trainieren. Die App bleibt dabei.
- **Stufe 1** übt seit Version 6.1 auf Wunsch der Familie das ganze ABC. Bei den lang ziehbaren Lauten (A E I U M L S N R F) hört das Kind den Laut, bei allen anderen den Anlaut im Wort („Womit fängt Tiger an?“). So muss niemand Stopp-Laute wie „t“ einzeln vorsprechen.
- **Stufe 2** übt erste Laute (Ei, Au, Eu, Sch, St, Sp, Pf, Ch) und schwierige Buchstaben. **Stufe 3** ist Stoff der 1. Klasse: Silben und Laute selbst sprechen. Beides sind Angebote, kein Muss.
- **Auswahl**: Seit Version 6.3 kommen unsichere Buchstaben deutlich öfter dran als sichere, neue nach und nach. Sind von 26 Buchstaben vier unsicher, geht gut die Hälfte der Aufgaben an diese vier (vorher ein Viertel).
- **English** setzt jetzt auf Alltagswortschatz (Essen und Trinken, Zuhause, Anziehen, Familie) und kurze Alltagssätze („I am hungry.“, „Water, please!“) ab Stufe 2. Das Hören steht im Vordergrund.
- **Spielzeit**: Drei Runden (Vorgabe der Schlafenszeit) dauern zusammen rund sieben Minuten. Das liegt gut unter der Empfehlung von höchstens 30 Minuten Bildschirmzeit für 3- bis 6-Jährige.

## 1. Was Vorschulkinder lernen sollen

| Befund | Quelle | Folge für die App |
|---|---|---|
| Vor der Schule geht es um „phonologische Bewusstheit im weiteren Sinne“: Silben, Reime, An- und Endlaute. Einzelne Laute im Wort zerlegen lernen Kinder meist erst in der Schule. | Hessisches Fortbildungsportal (Pillong, nach Barth) | Bildwörter mit hervorgehobenem Anlaut, Silbenwörter in Silbenfarben. Zerlegen ganzer Wörter kommt nicht vor. |
| Vorschul-Training mit Buchstaben und Lauten ist sinnvoll, wenn es spielerisch bleibt. *Hören, lauschen, lernen 2* übt 12 Buchstaben als Laute: A E M I O R U S L B T N. | Deutscher Bildungsserver; Leseprobe HLL 2 | Stufe 1 nutzt fast genau diese Buchstaben. |
| Für den Anfang eignen sich Wörter mit Dauerlauten (W F L M N R S) und lang gesprochenen Selbstlauten. Stopp-Laute (b d g k p t) und Konsonantenhäufungen kommen später. | Hessisches Fortbildungsportal (Pillong) | T, D, P, K, B, G erst ab Stufe 2. Bildwörter ohne Häufung am Anfang (z. B. Fee statt Frosch). |
| Buchstabennamen („em“, „be“) stören beim Zusammenschleifen, Kinder schreiben dann z. B. „Regn“. | LegaKids | Die App sagt nie Buchstabennamen. Sie erkennt sie nur, wenn das Kind sie sagt. |
| Das hessische Konzept zur sprachlichen Bildung setzt im Elementarbereich auf Bücher, Gespräche und alltagsintegrierte Förderung, nicht auf formalen Leseunterricht. | Hessisches Kultusministerium / HMSI | Die App ist eine spielerische Ergänzung, ohne Zeitdruck, ohne Fehlerton, ohne Sperre. Vorlesen bleibt wichtiger. |
| „Medien sind für Kinder wichtige Quellen ihres Lernens; zugleich kann hoher Medienkonsum ihr Lernen und ihre Entwicklung beeinträchtigen.“ | Bildungs- und Erziehungsplan Hessen | Kurze Runden (10 Karten), ein Erwachsener bewertet mit Haken und X und ist so dabei. |
| 3–6 Jahre: höchstens 30 Minuten Bildschirmzeit am Tag, möglichst nicht täglich, begleitet. | kindergesundheit-info.de (BIÖG, früher BZgA) | Ziel „ca. 15 Minuten am Tag“ passt. |

## 2. Neue Stufen im Spiel ABC

| Stufe | Buchstaben | Laute und Silben |
|---|---|---|
| **Stufe 1** | A bis Z (26), 10 Aufgaben pro Runde: etwa sechs unsichere, zwei neue, zwei sichere | keine |
| **Stufe 2** | Ä Ö Ü ß C J Q V X Y (10) | EI, AU, EU, SCH, ST, SP, PF, CH (8) |
| **Stufe 3** | keine | Silben (ma, lo, te …), Silben im Wort (Te·le·fon, Ra·ke·te), dazu ÄU, IE, NG, NK, CK und die Laute von Stufe 2, alles zum Sprechen |

Insgesamt 30 Buchstaben und 89 Laut-Karten.

**Reihenfolge neuer Buchstaben auf Stufe 1:** zuerst die Buchstaben des eigenen Namens (falls eingetragen), dann die lang ziehbaren Laute A M S I L E U N R F, dann O T K B H D P G W J Z V, zuletzt C Y X Q. Die Liste steht in `einstellungen.js` › `reihenfolge`.

**Silbenbilder (Version 6.3):** Das Bildwort muss mit genau dieser Silbe anfangen, auch vom Klang her. „ba“ passt zu Ba-na-ne, aber nicht zu Baby (klingt wie „be“) und nicht zu Ball (kurzer Laut). Deshalb sind 38 Bilder weg, zum Beispiel Sonne bei „so“, Tasse bei „ta“ und Birne bei „bi“. Für lo, ri, ru, fi, ta, tu, du, po, wi und wo gibt es vorerst keine Karte. Es bleiben 53 Silben.

**Frühere Abweichung vom Fibel-Vorschlag (bis Version 6.0):** Ich hatte vorgeschlagen, Stufe 1 genau nach der Fibel zu bauen (A L O M I S T E N D U P). Die Vorschul-Quellen sprechen dagegen, D, P und T schon auf Stufe 1 zu bringen. Stopp-Laute lassen sich nicht dehnen und schwer heraushören, und die Computerstimme kann sie nicht einzeln vorsprechen. Deshalb: Stufe 1 nach Vorschul-Forschung, Stufe 2 und Stufe 3 nach der Fibel-Reihenfolge.

## 3. Ausgetauschte Bildwörter

Kriterien: Das Bild muss eindeutig sein (Kinder können das Wort noch nicht lesen), der Anlaut muss klar hörbar sein, keine Konsonantenhäufung am Anfang.

| Karte | vorher | jetzt | Grund |
|---|---|---|---|
| E | Erdbeere | Engel | „Er-“ klingt nicht wie e |
| F | Frosch | Fee | Fr- am Anfang |
| D | Drache | Dose, Dusche | Dr- am Anfang |
| G | Geschenk | Gabel | „Ge-“ ist unbetont und undeutlich |
| K | Krone | Keks | Kr- am Anfang |
| M | Möhre | Mund | 🥕 heißt für viele Kinder „Karotte“ |
| N | Nuss | Nilpferd | 🥜 ist eine „Erdnuss“ |
| O | Orange, Oktopus | Opa | 🍊 wird oft „Mandarine“ genannt, 🐙 „Krake“ |
| U | Uhu, Uhr ⏰ | Unterhose, Uhr ⌚ | 🦉 sieht aus wie eine Eule, ⏰ ist ein „Wecker“ |
| J | Jaguar | Junge | 🐆 sieht aus wie ein Leopard |
| Y | Pony | Baby | 🐴 heißt für Kinder „Pferd“ |
| Ä | Ähre | Äpfel | „Ähre“ kennen Vorschulkinder kaum, die Fibel nutzt „Äpfel“ |
| Ö | Möhre | Flöte | siehe M |
| B | Ball ⚽ | Ball 🏀 | ⚽ heißt „Fußball“, also F |
| CH | Milch | (gestrichen) | Milch hat den ich-Laut, Buch/Kuchen/Drache den ach-Laut. Eine Karte, ein Laut. |
| ma | Mais | Maler | „Mais“ klingt nicht wie „ma“ |

## 4. Vorlesen und Hilfe

- Auf **Stufe 1** spricht die App seit Version 6 auch einzelne Laute („Mmmm“), nie den Buchstabennamen („Em“). Selbstlaute spricht sie seit Version 6.4.1 kurz („E wie Esel!“). Bei ihnen klingt der lange Laut wie der Name. Jeder Buchstabe hat ein festes Bildwort. Ente, Engel oder Insel kommen dort nicht vor, weil sie anders klingen.
- Auf **Stufe 3** sagt der Hilfe-Knopf das ganze Bildwort, nie die Silbe allein.
- Auf Stufe 2 und 3 spielt die App bei „falsch“ das Bildwort bzw. im Spiel English das Wort oder den Satz einmal vor. Erst dann fliegt die Karte ins Körbchen. Es gibt keinen Fehlerton.
- Steht der Laut nicht am Wortanfang (Drache, Maus, Taxi, Käfer), zeigt die Karte das Bildwort groß und gegliedert: „Dra-ch-e“, „M-au-s“. So verwechselt das Kind das Bild nicht mit einem Anlaut.
- Lob („Super!“, „Toll gemacht!“) und Begrüßungen werden standardmäßig nicht vorgelesen. Einschalten unter **Elternmenü › Spiel**.

## 5. Spiel English

- In Hessen beginnt Englisch in Klasse 3. Das Kerncurriculum räumt dem Hörverstehen zunächst Vorrang ein und setzt auf kurze, vorgefertigte Wendungen aus der eigenen Lebenswelt („Familie und Freunde“, Freizeit). Schreiben gibt es nur für Wörter, die das Kind schon sicher sprechen kann.
- Der British Council empfiehlt für junge Kinder kurze, regelmäßige Einheiten (etwa 15 Minuten), viele Wiederholungen und Englisch in **Alltagssituationen** wie Anziehen, Kochen oder Einkaufen.
- Deshalb:
  - **Stufe 1** (seit Version 6) = ein Thema pro Runde mit sechs Wörtern: Tiere, Essen, Familie, Anziehen. Das Kind hört „Touch the cat!“, tippt das Bild an und spricht „It's a cat!“ nach. Schrift und Übersetzung sind nicht zu sehen.
  - **Stufe 2** = 5 Wörter + 5 Sätze, dazu gehören jetzt auch die übrigen Alltagswörter und kurzen Sätze („Hello!“, „Water, please!“) sowie Alltagsroutinen: „Wash your hands!“, „Brush your teeth!“, „Time for bed!“, „It is raining.“, „How are you?“, „My name is …“.
  - **Stufe 3** = 10 längere Sätze: „Can I have some water, please?“, „Where are my shoes?“, „Can you help me, please?“ …
- Insgesamt 92 Wörter und 50 Sätze in britischem Englisch (z. B. „biscuit“, „mum“, „colour“). Gleich klingende Antworten zählen mit („to“ für „two“, „I“ für „eye“), ebenso Varianten wie „cookie“ für „biscuit“.
- Auf Stufe 2 und 3 wird jede Karte beim Erscheinen einmal auf Englisch vorgelesen (pro Stufe abschaltbar in CONFIG, `enAutoVorlesen`). Danach spricht das Kind sie nach und hört sich selbst. Erst dann erscheinen Haken und X.

## 6. Leseblätter und Urheberrecht

Die Leseblätter (Frau Locke / musicmeetstereisa) dürfen nur im Unterricht genutzt und nicht weitergegeben werden. Die App übernimmt deshalb nur die Buchstaben-Reihenfolge und die Übungsarten (offene Silben, Silben mit Selbstlaut vorne, Silbenwörter). Silben wie „ma“ sind frei. Sätze und Wortlisten der Blätter sind nicht enthalten.

## Quellen

- Hessisches Kultusministerium und Hessisches Ministerium für Soziales und Integration (2017): [Sprachliche Bildung und Förderung aller Kinder im Elementar- und Primarbereich – Konzept des Landes Hessen](https://kultus.hessen.de/sites/kultusministerium.hessen.de/files/2021-08/broschuere_sprachliche_bildung_und_foerderung_aller_kinder_im_elementar-_und_primarbereich_0.pdf)
- Land Hessen (2019): [Bildungs- und Erziehungsplan für Kinder von 0 bis 10 Jahren in Hessen](https://bep.hessen.de/sites/bep.hessen.de/files/2022-11/BEP_2019_Web.pdf)
- Hessisches Kultusministerium (2011): [Kerncurriculum Moderne Fremdsprachen Primarstufe](https://sts-ghrf-ruesselsheim.bildung.hessen.de/modul/englisch_methoden/Materialpool/KC_MFS_PrST_2011.pdf)
- J. Pillong, Amt für Lehrerbildung Hessen, Fortbildungsportal Schriftsprache: [Phonologische Bewusstheit](https://dms-portal.bildung.hessen.de/elc/fortbildung/pdo/schriftsprache/grundlagen/grund_lv/medien/phonol_sprache.pdf)
- J. Pillong (2006), Fortbildungsportal Schriftsprache Hessen: [Förderung der alphabetischen Lern- und Rechtschreibstrategien](https://dms-portal.bildung.hessen.de/elc/fortbildung/pdo/schriftsprache/foerderung/foe_schreiben/medien/foe_schwie_stell_.pdf)
- Deutscher Bildungsserver (DIPF): [Förderung der Schriftsprache – vorschulische Förder- und Präventivprogramme](https://www.bildungsserver.de/Foerderung-der-Schriftsprache-3654-de.html)
- E. Plume, W. Schneider: [Hören, lauschen, lernen 2 – Leseprobe](https://content.e-bookshelf.de/media/reading/L-8122848-ac2800a209.pdf)
- Universität des Saarlandes: [Kurzbeschreibung „Hören, lauschen, lernen“](https://www.uni-saarland.de/fileadmin/upload/fakultaet-p/gutenberg/Projekte/HLL_SW_und_Schule.pdf)
- C. D. Jones, S. K. Clark, D. R. Reutzel (2012): [Enhancing Alphabet Knowledge Instruction](https://core.ac.uk/download/32549463.pdf). Mehrere Durchgänge durchs ABC, mehr Zeit für schwierige Buchstaben, Start mit den Buchstaben des Namens
- LegaKids Stiftung: [Buchstabenname und Laut](https://www.legakids.net/fileadmin/user_upload/Downloads/Lurs-Akademie/8_Info.pdf)
- kindergesundheit-info.de (BIÖG, früher BZgA): [Empfehlungen zur Dauer der Mediennutzung](https://www.kindergesundheit-info.de/fileadmin/user_upload/kindergesundheit-info.de/Download/Medienumgang/Empfehlungen-Dauer-Mediennutzung_BZgA_kindergesundheit-info.pdf)
- Schrift: [Playwrite DE Grund (Fontsource, SIL OFL 1.1)](https://fontsource.org/fonts/playwrite-de-grund/about)
- British Council, LearnEnglish Kids: [How to start teaching kids English at home](https://learnenglishkids.britishcouncil.org/parents/helping-your-child/how-start-teaching-kids-english-home)
- WebKit Bugzilla: [Safari listet nur vorinstallierte Stimmen (Bug 290497)](https://bugs.webkit.org/show_bug.cgi?id=290497) und [Spracherkennung in Home-Bildschirm-Web-Apps nicht verfügbar (Bug 225298)](https://bugs.webkit.org/show_bug.cgi?id=225298)
