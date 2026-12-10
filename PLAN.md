# Schoolfrens – Plan

Lernprogramme für die **5. Klasse** im Browser. Ein Hauptmenü mit Fächern, in jedem Fach mehrere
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
| 🔢 Mathe | ✅ Einmaleins (klein, groß, geteilt, Quadratzahlen, gemischt) · ✅ Kopfrechnen (Plus/Minus, Mal/Geteilt, Zehner & Hunderter, Rechenregeln, gemischt) · ✅ Große Zahlen (Stellenwerte, Zusammensetzen, Runden, Vorgänger/Nachfolger) · ✅ Größen umrechnen (Länge, Gewicht, Zeit, Geld) |
| 💬 Englisch | ✅ Vokabeln (9 Themen, Auswahl, Hören, Schreiben) · ✅ Unregelmäßige Verben (simple past, Grundform, past participle) · ✅ Grammatik (to be, have got, simple present, do/does) |
| 🎵 Musik | ✅ Noten lesen (Violinschlüssel, Hilfslinien) · ✅ Intervalle (höher/tiefer, Schritt/Sprung, lesen, hören) · ✅ Notenwerte & Rhythmus (erkennen, rechnen, Takte ergänzen) |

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

### Phase 4 – Ideen
- ⬜ Fehler einer Runde gezielt wiederholen („Fehler üben“)
- ⬜ Mehr Vokabelthemen bzw. Listen passend zum Schulbuch
- ⬜ Musik: Bassschlüssel, Vorzeichen, Rhythmus nachklopfen
- ⬜ Mathe: Geometrie (Winkel, Flächen), schriftliches Rechnen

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
