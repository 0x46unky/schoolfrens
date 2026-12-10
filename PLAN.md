# Schoolfrens – Plan

Lernprogramme für die **5. Klasse** (Gymnasium NRW, G9) im Browser: Mathe, Deutsch, Englisch, Musik, Biologie, Religion. Ein Hauptmenü mit Fächern, in jedem Fach mehrere
Unterprogramme (Übungen). Jede richtige Antwort bringt Punkte; die Punkte sammeln sich je Fach immer
weiter an. Bauweise wie bei den anderen „frens“-Apps: statische Seite (GitHub Pages), reines JavaScript
ohne Build und ohne Fremdbibliotheken, Supabase (nur über RPC-Funktionen), Deutsch/Englisch,
Farbschema wie Snekfrens.

## Entscheidungen
| Thema | Entscheidung | Grund |
|---|---|---|
| Hosting | GitHub Pages, keine Abhängigkeiten | wie die anderen frens-Apps |
| Spieler | Dieselbe `players`-Tabelle und derselbe Spieler-Dialog wie Ratne/Snekfrens/Spacefrens; Spieler wird aus `fren.player`, `snek.player`, `space.player` … übernommen | ein Konto für alle Apps |
| Punkte | Tabelle `school_rounds` (eine Zeile je Runde), Punkte je Fach = Summe; Zugriff nur über Funktionen | Punkte wachsen immer weiter; Bestenliste je Fach und gesamt |
| Neue Übungen und SQL | Fach und Übung sind freie Kennungen (`^[a-z0-9-]+$`) | neue Übungen brauchen **kein** neues SQL |
| Gäste | Punkte nur lokal (`localStorage`), keine Bestenliste | wie bei den Spielen |
| Navigation | Hash-Router: `#/` → `#/mathe` → `#/mathe/einmaleins` | Zurück-Taste und Lesezeichen funktionieren, kein Server nötig |
| Programme | Verzeichnis `js/subjects.js`; jede Übung ist eine Datei unter `js/programs/` | neue Übung = eine Datei + ein Eintrag |
| Programm-Schnittstelle | `SF.register(fach, id, { mount(el, ctx), unmount() })` | einheitlicher Lebenszyklus; Aufräumen beim Verlassen |
| Aufgabenrunde | Baustein `js/quiz.js`: Zahl (mit Tastenfeld), Text, Auswahlknöpfe, Bild über der Frage, Ton; Punkte, Ergebnis | für Einmaleins, Kopfrechnen, Größen … wiederverwendbar |
| Fehlende Programme | Eingetragen, aber ohne Datei → Kachel „bald“ | zeigt schon den geplanten Umfang |

## Punkte
- Jede richtige Antwort bringt die Punkte der Aufgabe, schnelle Antworten ⚡ +5 (Zeitgrenze je Übung).
- Einmaleins: klein 10, geteilt 12, Quadratzahlen 15, groß 20 Punkte je Aufgabe. 10 Aufgaben je Runde.
- Kopfrechnen: Plus/Minus 10, Mal/Geteilt 15, Zehner & Hunderter 15, Rechenregeln 20; Tempo-Bonus unter 8 s.
- Server-Prüfung (Plausibilität): höchstens 30 Punkte je richtiger Aufgabe, mindestens 0,5 s je Aufgabe,
  höchstens 50 Aufgaben je Runde, höchstens eine Runde alle 5 Sekunden je Spieler.
- Offline oder zu schnell: Runden warten in einer Warteschlange (`school.pending`) und werden nachgereicht.

## Fächer und Unterprogramme (Klasse 5)
| Fach | Unterprogramme |
|---|---|
| 🔢 Mathe | ✅ Einmaleins (klein, groß, geteilt, Quadratzahlen, gemischt) · ✅ Kopfrechnen (Plus/Minus, Mal/Geteilt, Zehner & Hunderter, Rechenregeln, gemischt) · ✅ Große Zahlen (Stellenwerte, Zusammensetzen, Runden, Vorgänger/Nachfolger) · ✅ Größen umrechnen (Länge, Gewicht, Zeit, Geld) · ✅ Brüche (Anteile erkennen, Bruchteil, Ganzes) · ✅ Umfang & Fläche (Rechteck, Quadrat, rückwärts, L-Form, Flächeneinheiten) · ✅ Teiler & Primzahlen (Klasse 6) |
| 📝 Deutsch | ✅ Wortarten & Wörter (Wortarten erkennen, Steigerung, Zusammensetzung/Ableitung, Wortfamilie/Wortfeld) · ✅ Zeitformen (erkennen, umformen, starke Verben, haben/sein) · ✅ Satzglieder & Fälle (Subjekt, Prädikat, Objekte, Adverbiale; vier Fälle; Satzarten, Satzreihe/Satzgefüge) · ✅ Rechtschreibung & Komma (das/dass, s/ss/ß, Komma, wörtliche Rede) · ✅ Märchen, Fabel & Gedicht (Merkmale, Reimschema, sprachliche Bilder, Textfunktionen) |
| 💬 Englisch | ✅ Vokabeln (11 Themen, Auswahl, Hören, Schreiben) · ✅ Unregelmäßige Verben (Klasse 6: simple past, Grundform, past participle) · ✅ Grammatik (to be, have got, simple present, do/does, present progressive, my/your und s-genitive) |
| 🎵 Musik | ✅ Noten lesen (Violinschlüssel, Hilfslinien) · ✅ Intervalle (höher/tiefer, Schritt/Sprung, lesen, hören) · ✅ Notenwerte & Rhythmus (erkennen, rechnen, Takte ergänzen) · ✅ Zeichen & Begriffe (Dynamik, Tempo, Artikulation, Vorzeichen) · ✅ Dur, Moll & Takt (Dur/Moll, Konsonanz/Dissonanz, Takt hören, Taktart erkennen) |
| 🌱 Biologie | ✅ Lebewesen & Zelle (Kennzeichen des Lebendigen, Tier- und Pflanzenzelle, Mikroskop, Zelle–Gewebe–Organ) · ✅ Wirbeltiere (Wirbeltierklassen, Merkmale, Nutztiere und ihre Wildformen, Angepasstheit) · ✅ Pflanzen (Pflanzenorgane, Blütenteile, Bestäubung, Fotosynthese als Wortgleichung, Ausbreitung, Keimung) · ✅ Ernährung & Verdauung (Nährstoffe, Nährstoffnachweise, Verdauungsorgane und ihre Aufgaben) · ✅ Atmung, Blut & Bewegung (Klasse 6: Atemweg, Blutbestandteile, Herz und Kreislauf, Skelett, Gelenke, Gegenspielerprinzip) |
| 🕊️ Religion | ✅ Bibel (Altes/Neues Testament, Aufbau, Bibelstellen lesen, biblische Personen) · ✅ Jesus und seine Zeit (Stationen, Orte, Gruppen wie Pharisäer, Zöllner, Römer; Messias) · ✅ Feste & Kirchenjahr (Reihenfolge und Bedeutung christlicher Feste; jüdische und muslimische Feste) · ✅ Judentum, Christentum, Islam (Synagoge, Kirche, Moschee; Heilige Schriften, Symbole, Rituale, Abraham) · ✅ Kirche & Konfessionen (Klasse 6: Kirchenraum, katholisch/evangelisch, Pfingsten, Paulus, Ökumene) |

## Abgleich mit dem Kernlehrplan NRW, Gymnasium G9 (Stand 10.12.2026)
Die Kernlehrpläne beschreiben Kompetenzen **bis zum Ende der Erprobungsstufe (Klasse 6)**, nicht je
Klasse. Was in Klasse 5 und was in 6 kommt, legt jede Schule selbst fest; als Anhalt dienen das offizielle
Beispiel für einen schulinternen Lehrplan (Mathe, Musik) und der Lehrplan einer NRW-Schule mit dem
Lehrwerk „Access“ (Englisch).

Quellen:
- [Kernlehrplan Mathematik Gymnasium SI (2019)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_m_klp_3401_2019_06_23_0.pdf), Abschnitt 2.3
- [Beispiel schulinterner Lehrplan Mathematik (2020)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_m_silp_2020_01_31.docx), UV 5.1–6.10
- [Kernlehrplan Deutsch Gymnasium SI (2019)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_d_klp_3409_2019_06_23.pdf), Abschnitt 2.2, Inhaltsfelder 1 und 2
- [Beispiel schulinterner Lehrplan Deutsch (2020)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_d_silp_2020_01_31.pdf)
- [Kernlehrplan Englisch Gymnasium SI (2019)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_e_klp_3417_2019_06_23.pdf), Abschnitt 2.2
- [Schulinternes Curriculum Englisch, Irmgardis-Gymnasium Köln (Access)](https://schule.erzbistum-koeln.de/export/sites/schule/irmgardis-gymnasium-koeln/.content/.galleries/Fachbereiche/Englisch/Englisch_Homepageversion_G9_2_9_22.pdf)
- [Kernlehrplan Musik Gymnasium SI (2019)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_mu_klp_3406_2019_06_23_0.pdf), Abschnitt 2.2
- [Kernlehrplan Biologie Gymnasium SI (2019)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_bi_klp_-3413_2019_06_23.pdf), erste Stufe (Inhaltsfelder 1–3)
- [Beispiel schulinterner Lehrplan Biologie (2020)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_bi_silp_2020_01_31-1.pdf), UV 5.1–6.4
- [Kernlehrplan Katholische Religionslehre Gymnasium SI (2019)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_kr_klp_3403_2019_06_23_1.pdf), Abschnitt 2.2
- [Kernlehrplan Evangelische Religionslehre Gymnasium SI (2019)](https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_er_klp_3414_2019_06_23.pdf), Abschnitt 2.2

| Fach | Passt | Eher Klasse 6 | Fehlt noch (Klasse 5/6) |
|---|---|---|---|
| Mathe | Große Zahlen (UV 5.2: Stellenwerttafel, Runden), Größen (UV 5.2/5.3: Länge, Geld, Masse, Zeit), Kopfrechnen und Rechengesetze/„Vorfahrtsregeln“ (UV 5.3/5.4) | Quadratzahlen/Potenzen (UV 6.1); Kommazahlen erst „angebahnt“ (UV 6.4) | Brüche: Anteil, Bruchteil, Ganzes (UV 5.9); Umfang und Flächeninhalt (UV 5.6); Daten, Strichlisten, Diagramme (UV 5.1); Teilbarkeit, Primzahlen (UV 6.1) |
| Englisch | Vokabelthemen (Familie, Schule, Essen, Haus, Hobbys, Sport); to be, simple present | simple past, unregelmäßige Verben, present perfect (Klasse 6 in Access) | present progressive, possessive determiners, s-genitive (Klasse 5); Wochentage, Monate, Uhrzeit, Zahlen, Tagesablauf |
| Musik | Stammtöne im Violinschlüssel, Tondauern, Tonwiederholung/Tonschritt/Tonsprung, Intervalle der Stammtöne, Takt | – | Vorzeichen; Dynamik (pp–ff, crescendo), Tempo (ritardando, accelerando), Artikulation (legato, staccato); gerader/ungerader Takt, Auftakt; Dur/Moll, Pentatonik; Konsonanz/Dissonanz; Instrumente |

### Biologie und Religion (neu)
| Fach | Klasse 5 | Klasse 6 | Bewusst nicht in der App |
|---|---|---|---|
| Biologie | Kennzeichen des Lebendigen, Zelle, Mikroskop (UV 5.1); Wirbeltierklassen und Angepasstheit (UV 5.2); Nutztiere, Züchtung (UV 5.3); Pflanzenorgane, Fotosynthese, Keimung (UV 5.4); Blüte, Bestäubung, Ausbreitung (UV 5.5); Nährstoffe und Verdauung (UV 5.6) | Atmung und Blutkreislauf (UV 6.1); Skelett, Muskeln, Gelenke (UV 6.2) | Sexualerziehung (Inhaltsfeld 3) – gehört in den Unterricht, nicht in ein Punktespiel; Experimente, Mikroskopieren, Bewerten |
| Religion | Bibel als Buch, Aufbau, Personen wie Abraham und Sara (IF 5); Weihnachten/Ostern, Kirchenjahr (IF 4/7); Jesus in seiner Zeit (IF 3) | Anfänge der Kirche, Paulus, Gemeinde, Konfessionen (IF 4); Judentum, Christentum, Islam: Gotteshäuser, Rituale, Feste, Abraham (IF 6) | Eigene Glaubensfragen, Gebet, Urteilskompetenz – dafür gibt es keine richtige oder falsche Antwort |

Ein gemeinsames Fach **Religion** für katholisch und evangelisch: Beide Kernlehrpläne haben in der
Erprobungsstufe fast dieselben Wissensinhalte (Bibel, Jesus, Kirche, Feste, Judentum/Islam). Wo sich die
Konfessionen unterscheiden (z. B. Zahl der biblischen Bücher, Sakramente, Firmung/Konfirmation, Namen
wie Ijob/Hiob), wird das in der Aufgabe genannt oder die Frage weggelassen. Bibelstellen werden in der
gemeinsamen Schreibweise der Einheitsübersetzung und der Lutherbibel (Loccumer Richtlinien) abgefragt.

**Faktenprüfung (Dezember 2026):** Jede Aussage in Biologie und Religion wurde gegen deutsche Wikipedia-Artikel
und bei Bibelstellen gegen bibleserver.com (Einheitsübersetzung 2016 und Lutherbibel 2017) geprüft; die
Artikel stehen jeweils oben in der Programmdatei. Ungenaues wurde korrigiert (z. B. Hausschaf ← Armenisches
Mufflon, Wolf jagt meist 1–2 km, Dromedar-Höcker speichert Fett, Zakat als Pflichtabgabe, Christi Himmelfahrt
am 40. Tag der Osterzeit, Pilatus als Präfekt), nicht Belegbares wurde entfernt (z. B. Reißzähne, Seehund,
Fettfleckprobe, Grob-/Feintrieb). Ohne eigenen Beleg geblieben sind nur allgemeine Wortbedeutungen
(Gleichnis, Psalm, Prophet, Taufe, Altar) und offensichtliche Beispiele (Stein ist kein Lebewesen, Kartoffel
enthält Stärke). Glaubensaussagen sind als solche gekennzeichnet („nach muslimischem Glauben“), Unterschiede
zwischen den Konfessionen werden beschrieben, nicht bewertet.

„have got“ nennt der Kernlehrplan nicht ausdrücklich; ob es geübt wird, hängt vom Lehrwerk ab.

## Phasen
### Phase 1 – Gerüst ✅
- ✅ Hauptmenü, Fach-Seiten, Programm-Ansicht, Pfadleiste, Zurück-Knopf
- ✅ Programm-Schnittstelle, Platzhalter für fehlende Programme, DE/EN

### Phase 2 – Spieler, Punkte, erste Übung ✅ (lokal getestet)
- ✅ Spieler-Dialog wie die anderen frens-Apps, Punkte je Fach in der Kopfzeile, Bestenliste je Fach/gesamt
- ✅ Baustein Aufgabenrunde (Tastenfeld für Touch, Rückmeldung, Sterne, Fehlerliste)
- ✅ Mathe › Einmaleins
- ✅ `supabase/schema.sql` in Supabase ausgeführt
- ⬜ Spieler anlegen, Punkte und Bestenliste im Browser testen
- ⬜ GitHub Pages aktivieren und auf Handy/Tablet prüfen

### Phase 3 – Weitere Übungen
- ✅ Mathe › Kopfrechnen
- ✅ Mathe › Größen umrechnen, Große Zahlen
- ✅ Englisch › Vokabeln, Unregelmäßige Verben, Grammatik
- ✅ Musik › Noten lesen, Intervalle, Notenwerte & Rhythmus (Noten als SVG, Töne per WebAudio)

### Phase 4 – Lücken zum Kernlehrplan schließen ✅
- ✅ Mathe › Brüche: Anteil, Bruchteil, Ganzes (UV 5.9)
- ✅ Musik › Fachbegriffe: Dynamik, Tempo, Artikulation; Vorzeichen
- ✅ Mathe › Umfang und Flächeninhalt von Rechteck und Quadrat (UV 5.6), zusammengesetzte Figuren, Flächeneinheiten
- ✅ Musik › Dur oder Moll hören, Konsonanz/Dissonanz, gerader oder ungerader Takt, Taktart erkennen
- ✅ Mathe › Teilbarkeit und Primzahlen (UV 6.1)

### Phase 5 – Biologie und Religion
- ✅ Biologie › Wirbeltiere
- ✅ Religion › Bibel
- ✅ Biologie › Lebewesen & Zelle, Pflanzen, Ernährung & Verdauung, Atmung, Blut & Bewegung
- ✅ Religion › Feste & Kirchenjahr, Judentum, Christentum, Islam, Jesus und seine Zeit, Kirche & Konfessionen
- ✅ Alle Aussagen in Biologie und Religion mit öffentlichen Quellen abgeglichen (siehe unten)

### Phase 6 – Deutsch ✅
- ✅ Fünf Übungen nach Kernlehrplan Deutsch (Erprobungsstufe): Wortebene, Satzebene, Orthografie, Texte
- ✅ Regeln und Formen geprüft mit Wikipedia und duden.de; nicht vollständig belegte Formen (lesen, sehen, klein, schnell, lang) herausgenommen; Beispielsätze und Gedichtstrophen sind eigene Texte
- Bewusst nicht als Quiz: Erzählen, Schreiben, Gespräche, Medien (Inhaltsfelder 3 und 4) – dafür gibt es keine eindeutig richtige Antwort

### Phase 7 – Ideen
- ⬜ Fehler einer Runde gezielt wiederholen („Fehler üben“)
- ⬜ Mehr Vokabelthemen bzw. Listen passend zum Schulbuch
- ⬜ Musik: Bassschlüssel, Vorzeichen, Rhythmus nachklopfen
- ⬜ Mathe: Winkel, schriftliches Rechnen

## Offene Fragen
- Vokabellisten passend zu einem bestimmten Schulbuch (z. B. Lehrwerk der Schule)?
- Eigene Vokabellisten eingeben können?

## Dateien
```
index.html                 Oberfläche (Kopfzeile, Ansicht, Dialoge Spieler/Bestenliste)
css/style.css              Gestaltung
js/config.js               Supabase-Projekt und öffentlicher Schlüssel (wie die anderen frens-Apps)
js/i18n.js                 Texte der Oberfläche DE/EN
js/ui.js                   DOM-Hilfen (el, fmt, rand, pick)
js/store.js                localStorage-Hilfen (Präfix school.)
js/online.js               Spieler + Punkte (Supabase RPC), Warteschlange
js/subjects.js             Verzeichnis: Fächer und Übungen, SF.register
js/router.js               Hash-Router
js/quiz.js                 Baustein Aufgabenrunde und Quiz.register (Varianten, Themen)
js/speech.js               Englische Sprachausgabe (Sprachsynthese des Browsers)
js/music.js                Noten als SVG (eigener Violinschlüssel), Töne per WebAudio
js/data/*.js               Wortlisten u. a.
js/programs/*.js           Eine Übung je Datei
js/app.js                  Start, Ansichten, Punkte, Spieler, Bestenliste
supabase/schema.sql        Tabelle und Funktionen
```

## Neue Übung anlegen
1. In `js/subjects.js` beim Fach einen Eintrag `{ id, icon, title: {de, en}, desc: {de, en} }` ergänzen.
2. `js/programs/<fach>-<id>.js` anlegen:
   ```js
   SF.register('mathe', 'kopfrechnen', {
     mount(el, ctx) {
       // ctx.lang, ctx.t, ctx.L, ctx.store (eigener Speicherbereich), ctx.back()
       // nach jeder Runde: ctx.reportRound({ correct, total, points, durationMs }) → Element für die Ergebnisseite
     },
     unmount() { /* Timer stoppen, Töne beenden */ },
   });
   ```
   Für Übungen mit Zahl-Antworten und Varianten reicht `Quiz.register(fach, id, { round, speedBonus, modes })`
   (siehe `mathe-kopfrechnen.js`); für eigene Abläufe `Quiz.run(el, ctx, { … })` oder `SF.register` direkt.
3. Die Datei in `index.html` vor `js/app.js` einbinden.
