# Schoolfrens

Lernprogramme für die 5. Klasse (ausgerichtet am Kernlehrplan NRW, Gymnasium G9) im Browser: Mathe, Deutsch, Englisch, Musik, Biologie und Religion, jeweils mit mehreren kleinen
Übungen. Jede richtige Antwort bringt Punkte, die sich je Fach immer weiter sammeln. Deutsch/Englisch,
gemeinsame Bestenliste, Spieler-Code wie bei Ratne, Blockfrens, Snekfrens, Curvefrens und Spacefrens.

## Lokal starten
Im Projektordner: `python -m http.server 8000` und http://localhost:8000 öffnen
(direkt per `file://` funktioniert die Bestenliste nicht zuverlässig).

## Einrichtung
1. `supabase/schema.sql` einmal im Supabase-Dashboard (SQL Editor) ausführen –
   im selben Projekt wie die anderen frens-Apps (nutzt die Tabelle `players` und `register_player`).
2. GitHub Pages für den Branch `main` (Ordner `/`) aktivieren.

## Übungen
- **Mathe › Einmaleins**: kleines und großes Einmaleins, Geteilt-Aufgaben, Quadratzahlen bis 20², gemischt.
  10 Aufgaben je Runde, Bildschirm-Tastenfeld für Handy und Tablet.
- **Mathe › Kopfrechnen**: Plus/Minus bis 1000, Mal/Geteilt, Zehner & Hunderter, Rechenregeln
  (Punkt vor Strich, Klammern), gemischt.
- **Mathe › Große Zahlen**: Stellenwerte, Zahlen zusammensetzen, Runden, Vorgänger/Nachfolger.
- **Mathe › Größen umrechnen**: Länge, Gewicht, Zeit, Geld.
- **Mathe › Umfang & Fläche**: Umfang und Flächeninhalt von Rechteck und Quadrat, fehlende Seiten, zusammengesetzte Figuren, Flächeneinheiten (mm² bis ha).
- **Mathe › Teiler & Primzahlen** (Stoff ab Klasse 6): Teilbarkeitsregeln, Teiler, Primzahlen, Primfaktorzerlegung.
- **Mathe › Brüche**: Anteile an Kreis und Streifen erkennen, Bruchteil berechnen (³⁄₄ von 20 €), das Ganze finden.
- **Deutsch › Wortarten & Wörter**: Wortart eines markierten Wortes, Steigerung, Zusammensetzung und Ableitung, Wortfamilie und Wortfeld.
- **Deutsch › Zeitformen**: Zeitform erkennen, Sätze umformen, starke Verben und „hat“ oder „ist“.
- **Deutsch › Satzglieder & Fälle**: Subjekt, Prädikat, Objekte, Adverbiale; Nominativ bis Akkusativ; Satzarten, Satzreihe und Satzgefüge.
- **Deutsch › Rechtschreibung & Komma**: das oder dass, s/ss/ß, Komma bei Aufzählung und Nebensatz, wörtliche Rede.
- **Deutsch › Märchen, Fabel & Gedicht**: Merkmale, Reimschema, Vergleich/Personifikation/Metapher, Textfunktionen.
- **Englisch › Vokabeln**: 217 Wörter in 11 Themen – Auswahl in beide Richtungen, Hören (Sprachausgabe des Browsers), Schreiben.
- **Englisch › Unregelmäßige Verben** (Stoff ab Klasse 6): simple past wählen und schreiben, Grundform finden, past participle.
- **Englisch › Grammatik**: to be, have got, simple present, do/does und don't/doesn't, present progressive, my/your und s-genitive.
- **Musik › Noten lesen**: Notennamen im Violinschlüssel, auch mit Hilfslinien; die Note erklingt nach der Antwort.
- **Musik › Intervalle**: höher oder tiefer, Schritt oder Sprung, Intervalle im Notenbild lesen und hören.
- **Musik › Notenwerte & Rhythmus**: Notenwerte erkennen und umrechnen, 4/4-Takte ergänzen.
- **Musik › Dur, Moll & Takt**: Dur oder Moll hören, Konsonanz oder Dissonanz, gerader oder ungerader Takt, Taktart im Notenbild.
- **Musik › Zeichen & Begriffe**: Dynamik (pp bis ff, crescendo), Tempo und Artikulation (ritardando, accelerando, legato, staccato), Vorzeichen (fis, es, b …).
- **Biologie › Wirbeltiere**: Wirbeltierklassen zuordnen, Merkmale (Atmung, Haut, Eier, gleichwarm/wechselwarm), Nutztiere und ihre Wildformen, Gebisse, Angepasstheit von Säugetieren und Vögeln.
- **Religion › Bibel**: Altes oder Neues Testament, Aufbau und Entstehung, Textsorten, Bibelstellen lesen (Mk 4,30), Personen der Bibel. Für katholischen und evangelischen Unterricht.
- **Biologie › Lebewesen & Zelle**: Kennzeichen des Lebendigen, Tier- und Pflanzenzelle, Mikroskop (Gesamtvergrößerung), Zelle – Gewebe – Organ – Organismus.
- **Biologie › Pflanzen**: Blütenteile an einer Zeichnung, Pflanzenorgane, Fotosynthese und Keimung, Bestäubung und Ausbreitung.
- **Biologie › Ernährung & Verdauung**: Nährstoffe und ihre Energie, Nachweise, Weg der Nahrung, Verdauungsorgane.
- **Biologie › Atmung, Blut & Bewegung** (Stoff ab Klasse 6): Atemweg, Gasaustausch, Rauchen, Blut und Herz, Gelenke, Knochen, Muskeln.
- **Religion › Jesus und seine Zeit**: Orte, Stationen seines Lebens, Menschen zur Zeit Jesu, Begriffe und Gleichnisse.
- **Religion › Feste & Kirchenjahr**: Reihenfolge im Kirchenjahr, christliche Feste, jüdische und muslimische Feste.
- **Religion › Judentum, Christentum, Islam**: Synagoge, Kirche, Moschee; Schriften, Symbole, Rituale, Abraham.
- **Religion › Kirche & Konfessionen** (Stoff ab Klasse 6): Pfingsten und Paulus, Kirchenraum, katholisch und evangelisch, Ökumene.

Alle Aussagen in Biologie und Religion sind mit öffentlichen Quellen (Wikipedia, bibleserver.com) abgeglichen.

Ideen für weitere Übungen: siehe Plan.

## Datenschutz
Für Spieler werden nur Name und Übungsergebnisse (Punkte je Fach) gespeichert (Supabase, Frankfurt).
Gäste üben nur im Browser. Kein Tracking, keine Werbung, keine externen Schriften.

Plan und nächste Schritte: [PLAN.md](PLAN.md).

## Zugangssperre
`index.html` lädt im `<head>` die Datei `gate.js`. Neue Besucher landen auf `gate.html` und müssen das
Passwort eingeben, danach geht es zur aufgerufenen Seite weiter. Die Freischaltung bleibt im Browser
gespeichert (`school.gate`). Wer Schoolfrens schon benutzt hat (`school.player`, auch als Gast), wird
ohne Abfrage durchgelassen. Im Code steht nur der SHA-256-Wert des Passworts. Das ist bewusst nur eine
schwache Hürde und kein echter Schutz. Für ein neues Passwort `TOKEN` in `gate.js` und `gate.html`
ersetzen.
