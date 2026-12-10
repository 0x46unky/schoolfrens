# Änderungen

Kennung jeder Version: **vN**. Sie steht unten auf der Seite („Schoolfrens vN“), als Git-Tag
und im Namen zugehöriger SQL-Dateien (`supabase/vN_….sql`).

| Version | Neu | SQL-Update |
|---|---|---|
| **v17** | Neues Fach Deutsch: fünf Übungen nach Kernlehrplan, Regeln und Formen mit Quellen geprüft | – |
| **v16** | Runden werden wieder zuverlässig gesendet; Ergebnisseite zeigt, ob die Runde gespeichert wurde | – |
| **v15** | Biologie und Religion vollständig, alle Aussagen mit Quellen geprüft | – |
| **v14** | Passwortabfrage für neue Spieler (schwache Hürde, nur wer den Link und das Passwort kennt) | – |
| **v13** | Neue Fächer Biologie und Religion: Wirbeltiere, Bibel | – |
| **v12** | Spieler aus Blockfrens3D und Tankfrens werden übernommen | – |
| **v11** | Mathe › Teiler & Primzahlen (Kernlehrplan UV 6.1, Klasse 6): Teilbarkeitsregeln, Teiler, Primzahlen, Primfaktorzerlegung | – |
| **v10** | Musik › Dur, Moll & Takt (Kernlehrplan Erprobungsstufe): Dur/Moll und Konsonanz/Dissonanz hören, gerader/ungerader Takt, Taktart erkennen | – |
| **v9** | Mathe › Umfang & Fläche (Kernlehrplan UV 5.6/5.7): Rechteck und Quadrat, rückwärts rechnen, zusammengesetzte Figuren, Flächeneinheiten | – |
| **v8** | Musik › Zeichen & Begriffe (Kernlehrplan Erprobungsstufe): Dynamik, Tempo und Artikulation, Vorzeichen mit Notenbild | – |
| **v7** | Mathe › Brüche (Kernlehrplan UV 5.9): Anteile erkennen, Bruchteil berechnen, das Ganze finden | – |
| **v6** | Abgleich mit dem Kernlehrplan NRW (Gymnasium): Vokabeln um Zahlen, Monate, Uhrzeit und Tagesablauf erweitert (217 Wörter, 11 Themen); Grammatik um present progressive sowie my/your und s-genitive ergänzt; unregelmäßige Verben als Stoff ab Klasse 6 gekennzeichnet | – |
| **v5** | Musik › Noten lesen (Violinschlüssel, mit Hilfslinien), Intervalle (höher/tiefer, Schritt/Sprung, lesen, hören), Notenwerte & Rhythmus (erkennen, rechnen, 4/4-Takte ergänzen); Noten als SVG, Töne per WebAudio | – |
| **v4** | Englisch › Vokabeln (162 Wörter in 9 Themen; Auswahl in beide Richtungen, Hören mit Sprachausgabe, Schreiben), Unregelmäßige Verben (simple past, Grundform, past participle), Grammatik (to be, have got, simple present, do/does) | – |
| **v3** | Mathe › Große Zahlen (Stellenwerte, Zusammensetzen, Runden, Vorgänger/Nachfolger) und Größen umrechnen (Länge, Gewicht, Zeit, Geld); Aufgabenrunde kann jetzt auch Auswahl, Texteingabe, Bilder und Töne | – |
| **v2** | Mathe › Kopfrechnen: Plus/Minus bis 1000, Mal/Geteilt, Zehner & Hunderter, Rechenregeln (Punkt vor Strich, Klammern), gemischt | – |
| **v1** | Hauptmenü mit Mathe, Englisch, Musik; Fach-Seiten; Spieler-Code wie die anderen frens-Apps; Punkte je Fach und Bestenliste; Mathe › Einmaleins (klein, groß, geteilt, Quadratzahlen, gemischt) | `schema.sql` (Grundlage) |

## Neue Version veröffentlichen
1. `APP_VERSION` in `js/app.js` und alle `?v=` in `index.html` auf die neue Nummer setzen.
2. Braucht die Version Änderungen an der Datenbank: `supabase/vN_beschreibung.sql` anlegen,
   denselben Inhalt an `supabase/schema.sql` anhängen und **zuerst in Supabase ausführen**.
   (Neue Übungen oder Fächer brauchen kein SQL.)
3. Diese Tabelle ergänzen, committen, Git-Tag setzen (`git tag -a vN -m vN`) und hochladen (`git push --follow-tags`).
