# Prüfbericht – Sebastians Oche 2.0

Stand: 29.12.2026. Ausschließlich isolierte Testdaten und Simulationen; keine Ergebnisse von Sebastian werden hinzugefügt oder erfunden.

## Automatisierte Tests

`npm test`: **44 Tests bestanden, 0 fehlgeschlagen**. Ausgabe: `tests/results-v2.txt`.

Die vorherigen Prüfungen für Bust, legale Finishes, frühe Checkout-Dartzahl, feste Legs, First-to, Best-of, lokale Spieler, Rückgängig, gewichtete Statistik, First Nine, Doppelangaben, Importprüfung, Speicherfehler, Kamerageometrie und Offlinecache bestehen weiterhin.

Zusätzlich geprüft:

- First-to Sets und Best-of Sets mit getrenntem Legziel pro Set.
- Setgewinn setzt die Legzähler für das nächste Set zurück und behält die gesamten gewonnenen Legs.
- Wechselnde Spieler und Starter, Setstand 1:1, fortgesetztes drittes Set.
- Rückgängig an einer Setgrenze und nach Matchende stellt Restpunkte und Setzähler wieder her.
- Export-/Import-Replay mit Setnummern, Ablehnung manipulierter Setnummern.
- Sicherungen aus Version 1 werden mit alten Matchereignissen, Training und einer angefangenen Einzel-Dart-Aufnahme eingelesen. Keine Ereignisse werden verworfen. Lokaler Datenschlüssel und Sicherungsschema bleiben unverändert.
- Alle neun Aufnahmekategorien in fester Reihenfolge; Grenzen 0/20/21/40/41/60/61/160/161/180 werden genau einmal zugeordnet.
- Modell 2 liefert ausschließlich aus echten Dartfeldern zusammengesetzte legale Scoringaufnahmen. Bei ruhigem 41er-Profil sind 120 und 1 ausgeschlossen.
- Die Streuungseinstellung verändert die gemessene Scoringstreuung. Die alte Botimplementierung bleibt zum Fortsetzen alter Matches verfügbar.
- Service-Worker-Version 2 speichert alle zwölf App-Dateien und bedient Navigation bei simuliertem Netzausfall aus dem Cache. Alte Dateicaches werden gelöscht, keine lokalen Spielstände.

## Neue Bot-Simulationen

`node tests/bot-v2-report.js`: **24.000 unabhängige Legs** (acht Profile mit je 3000 Legs), zusätzlich **40.000 Scoringaufnahmen** (je 5000 pro Profil bei 501 Rest). Die Kalibrierungsproben sind nicht mitgezählt. Alle simulierten Aufnahmen sind durch die Spielregeln erneut geprüft; kein Leg wurde wegen zu langer Dauer abgebrochen.

Alle Profile unten: Modell 2, Doppelziel 25 %, Streuung 10/100. Scoringbereiche betreffen die zusätzlichen Aufnahmen bei 501 Rest, nicht Finishes.

| Zielaverage | Gemessener Average | Doppelquote | Scoring-Minimum | Scoring-Maximum |
| --- | ---: | ---: | ---: | ---: |
| 20 | 19,99 | 25,22 % | 3 | 45 |
| 30 | 28,40 | 24,49 % | 15 | 45 |
| 41 | 42,81 | 25,16 % | 21 | 66 |
| 50 | 50,45 | 24,69 % | 40 | 70 |
| 60 | 61,02 | 25,43 % | 60 | 85 |
| 70 | 70,20 | 24,93 % | 70 | 100 |
| 80 | 79,91 | 25,50 % | 80 | 125 |
| 100 | 94,49 | 24,87 % | 121 | 180 |

Das Ziel 41 ergab über 3000 Legs ca. 42,81 bei 25,16 % Doppeln. Die 5000 zusätzlichen Scoringaufnahmen lagen zwischen 21 und 66. Diese Zahlen sind langfristige Simulationsergebnisse und keine Zusicherung für ein einzelnes Match. Bei <=170 Rest bleiben legale Checkout- und Bustfolgen möglich. Ein Ziel von 100 bei schwachen Doppeln ist im Modell nicht genau erreichbar; die unabhängige Anzeigeprobe im Matchmenü zeigt Abweichungen und bei mehr als 5 Averagepunkten einen Hinweis. Die Kalibrierung wählt den besten tatsächlich geprüften Stärkewert statt eines ungeprüften Intervallmittelpunkts.

Die ursprünglichen 39.000 Prüflegs der Version 1 sind historisch in `tests/bot-report.json` und `TESTBERICHT-1.0.md` dokumentiert. Sie gelten nicht als Messergebnisse des neuen Modells.

## Tatsächlich im Browser bedient

- Kompletter Spielbildschirm in einem 390 × 650-CSS-Pixel-Fenster betrachtet. Beide Reststände, Legs, Average, First Nine, Dartzahl, Doppelbilanz, Ziffernblock, Eintragen und Rückgängig waren gemeinsam sichtbar. Zifferntasten dort ca. 89 × 54 Pixel.
- Zusätzlich 375 × 600 geprüft: Inhalt 375 Pixel breit, Dokumenthöhe 600 Pixel ohne Überlauf. Untere Tasten, Rückgängig und Aufnahmen lagen oberhalb der Navigation. Auch Einzel-Darts mit allen 20 Zahlen, Bull, Miss und Doppelversuch-Checkbox waren erreichbar.
- 26 Punkte eingegeben; eigener Rest 441 → 415. Ein bestehender Bot wurde über das Matchmenü auf Ziel 41 und Streuung 10 aktualisiert; vorangegangene Aufnahmen blieben bestehen. Der neue Bot antwortete mit 45 statt eines erzwungenen Extremwertes.
- Kamera direkt im normalen Match geöffnet; im Kopf blieben die aktuellen Reststände sichtbar. Schließen führte ins selbe Match zurück. Der Bildanalysealgorithmus ist derselbe experimentelle Ansatz wie in Version 1.
- Set-Match über die Oberfläche angelegt: 301, First to 2 Sets, First to 1 Leg pro Set. Nach 180 + 121 Punkten wurde der erste Setgewinn korrekt angezeigt, Set 2 begann mit 301 Rest und 0 aktuellen Legs.
- Nach dem zweiten Setgewinn wurde das Match beendet und nach erneutem Laden als abgeschlossen wieder geöffnet.
- Eine alte pausierte Partie wurde über Statistik → Details → Fortsetzen wieder aktiviert; ihre bisherigen Aufnahmen und Restpunkte blieben erhalten.
- Neue Aufnahmekategorien und Kennzeichnung aktiver/pausierter/beendeter Matches in der Oberfläche beobachtet.
- Eine fehlerhafte Vorauswahl von 0 bei unbekannten Doppelversuchen wurde gefunden und korrigiert. Die Finishabfrage zeigte danach „Unbekannt“ als Standard.

## Verbleibende Grenzen

Kein physischer iPhone-Touch-/Safari-/Flugmodus-Test und keine echte Kamera am Blade 6. Die schmale Chromium-Prüfung belegt das Layout, keine iOS-Zertifizierung. Die Kamera bleibt bestätigungspflichtig und experimentell; ihre reale Erkennungsqualität ist ungemessen. Es gibt keine automatische Cloud-Synchronisierung. Bilder werden nicht übertragen. Regelmäßige JSON-Sicherung bleibt nötig.

Die zusätzliche Live-Browserprüfung der vorherigen Version wurde an der OpenAI-Anmeldung von der automatischen Freigabeprüfung blockiert. Die lokale Browserprüfung dieser Version erfolgte über die Entwicklungsvorschau; die Veröffentlichung wird separat vom Hosting bestätigt.
