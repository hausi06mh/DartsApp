# Prüfbericht – Oche 1.0

Stand: 29.12.2026. Alle unten genannten Spielergebnisse sind isolierte Tests. Die ausgelieferte App enthält keine persönlichen Ergebnisse und keine automatisch angelegten Demodaten.

## Automatisierte Tests

`npm test`: 34 Tests, 34 bestanden, 0 fehlgeschlagen. Vollständige Ausgabe: `tests/results.txt`.

Geprüft wurden:

- Overscore, ein Punkt Rest, Null ohne Doppel, Bust nach vorherigen Treffern derselben Aufnahme.
- Früher Checkout in ein/zwei Darts und Bull 50; Straight-Out; Miss und markierte Doppelversuche.
- Unmögliche Summen/Finishes; alle generierten Checkoutwege bis 180 mit 1–3 Darts in beiden Out-Modi werden erneut durch die Regeln ausgewertet.
- Exakt drei feste Legs, First-to, Best-of, wechselnde Starter, Turnus lokaler Spieler.
- Rückgängig nach Leg-/Matchende und Entfernen von Bot-Antwort plus eigener vorheriger Aufnahme.
- Gewichteter Average, First Nine, Bust-/Finish-Dartzahlen, beste Legs, höchstes Finish, Kategorien, lückenhafte Doppelangaben und Checkoutquote.
- Trennung von Bot, Solo, lokalen Gegnern und Turnieren.
- Vollständige Speicherung/Wiederöffnung und Export/Import mit Match, Training, Kalibrierung und angefangener Aufnahme; Ablehnung manipulierter Ereignisse, doppelter Match-IDs, falscher Regeln und fehlerhafter JSON-Dateien. Speicherfehler werden nicht verschwiegen.
- Service Worker: alle zwölf benötigten Dateien im Cache, Entfernung nur alter Oche-Caches, Navigation bei simulierter ausgefallener Netzwerkverbindung aus Offlinecache, keine Übernahme fremder Ursprünge.
- Boardfeld-Geometrie, Bull-/Double-/Triple-Radien und vierseitige Perspektivkalibrierung; Ablehnung ungültiger/überkreuzter Punkte.
- Kamera anhand synthetischer Bilder: identische Bilder erzeugen keine Kandidaten, neue längliche Pixelform wird gefunden, großflächiger Lichtwechsel wird abgelehnt.
- 150 zusätzliche seeded Bot-Legs werden Dart für Dart auf Legalität und Abschluss innerhalb 1000 Aufnahmen geprüft.

## Bot-Messung

`npm run bot:check`: 13 Kombinationen mit je 3000 unabhängigen Legs = **39.000 Prüflegs**, zusätzlich zu den Kalibrierungsproben. Kein Leg wurde wegen zu langer Dauer abgebrochen. Maschinenlesbare Ergebnisse: `tests/bot-report.json`.

Bei 25 % Zieldoppelquote und 25 % Schwankung:

| Zielaverage | Gemessener Average | Gemessene Doppelquote |
| --- | ---: | ---: |
| 20 | 20,16 | 25,62 % |
| 30 | 29,98 | 25,18 % |
| 40 | 40,87 | 25,63 % |
| 50 | 49,95 | 24,50 % |
| 60 | 60,05 | 25,18 % |
| 70 | 68,47 | 25,73 % |
| 80 | 81,02 | 25,76 % |
| 100 | 85,32 | 24,93 % |

Bei Zielaverage 50 und 50 % Schwankung:

| Zieldoppelquote | Gemessener Average | Gemessene Doppelquote |
| --- | ---: | ---: |
| 5 % | 31,41 | 4,89 % |
| 10 % | 51,16 | 9,73 % |
| 40 % | 49,94 | 40,05 % |
| 60 % | 49,69 | 58,85 % |
| 80 % | 49,30 | 79,94 % |

Extreme Kombinationen sättigen das Modell: Ein Zielaverage von 100 bei 25 % Doppel bzw. 50 bei 5 % Doppel wird nicht erreicht. Die App zeigt dazu ihre unabhängige 600-Leg-Probe und bei mehr als 5 Averagepunkten Abweichung einen Hinweis. Gemessene Langzeitwerte sind keine Garantie für kurze Matches.

## Durchgeführte Browserprüfung

In der bereitgestellten Chromium-Vorschau tatsächlich bedient:

- 301-Solo mit einem festen Leg gestartet; 180 und 121 eingegeben.
- Beim 121er-Finish zwei Darts gewählt: korrekt abgelehnt. Mit drei Darts und einem expliziten Doppelversuch abgeschlossen.
- Nach erneutem Laden blieb das abgeschlossene Leg mit sechs Darts und Average 150,5 erhalten.
- Rückgängig öffnete das Leg wieder. S20 in Einzel-Dart-Eingabe gewählt. Nach Reload blieb der erste Dart der noch unvollständigen Aufnahme erhalten.
- Round the Clock gestartet, zwei Treffer auf Zahl 1 eingetragen. Nach Reload blieb Zahl 2 als aktuelles Ziel mit 2/3 Treffern erhalten.
- Ein 501-Botmatch wurde mit Worker-Kalibrierung gestartet. Nach einer eigenen 60er-Aufnahme antwortete der Bot mit legalen S20 · S20 · T20 (100 Punkte) und der Zug wechselte korrekt zurück.
- Datenbereich meldete nach Statusprüfung **Offline bereit**; die benötigten App-Dateien lagen im Cache.
- Mobile Browserprüfung in einem 390 × 844-Pixel-Iframe (375 Pixel Inhaltsbreite nach Scrollbar): kein horizontaler Überlauf, Zifferntasten 96 × 58 Pixel. Eine Aufnahme mit 60 Punkten wurde dort über die Bedienelemente eingetragen. Ein echter iPhone-Touch-/Safari-Test und Flugmodus wurden nicht durchgeführt.
- Kamera starten im Browser lieferte erwartungsgemäß „Requested device not found“. Danach konnte das manuelle Match mit zwei Miss-Darts fortgesetzt werden; der Kameraausfall blockierte die Aufnahme nicht.

## Noch offen / experimentell

- Kein Zugriff auf Sebastians reales iPhone oder Blade 6. Kamerafreigabe, Rückkamera, Spitzenlokalisierung, reale Trefferquote, Mehrfachdarts und tatsächliche Kalibrierqualität müssen dort getestet werden. Synthetische Bildtests belegen nur den implementierten Algorithmus, keine Autoscoring-Zuverlässigkeit.
- Private Hosting-Anmeldung, Home-Bildschirm-Installation und Offline-Start auf echtem iOS können erst auf dem Zielgerät abschließend geprüft werden. Der Service-Worker-Code wurde in einem Netzwerkausfall-Test geprüft, der Browsercache in Chromium beobachtet.
- JSON-Export/Import und Speicherfehler wurden im Test mit einem Storage-Adapter geprüft; der iOS-Dateiauswahldialog ist geräteabhängig.
- Es gibt kein automatisches Cloudbackup und keine geräteübergreifende Synchronisation. Regelmäßige JSON-Sicherung bleibt nötig.
- Eine weitere Trainingsübung ist noch nicht implementiert; Round the Clock ist vollständig vorhanden.
