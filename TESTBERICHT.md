# Prüfbericht – Sebastians Oche 2.1

Stand: 29.12.2026. Nur isolierte Testdaten und Simulationen. Keine persönlichen Ergebnisse wurden in die ausgelieferte App eingefügt.

## Ergebnis

54 automatische Tests bestanden, 0 fehlgeschlagen. Vollständige Ausgabe: `tests/results-v2.1.txt`.

Die 44 Tests aus Version 2.0 bestehen weiterhin: Spiellogik, Sets/Legs, gewichtete Statistik, Rückgängig, alte Sicherungen, Trainingsdaten, ruhigeres Botmodell, Kamera-Geometrie und Offlinebetrieb. Die Botparameter und die Bildanalyse wurden in dieser Version nicht geändert; die Messungen der Version 2.0 bleiben als historische Prüfungen dokumentiert.

## Zehn zusätzliche Tests

- Erkennung direkt auscheckbarer Doppelreste einschließlich Bull 50.
- Keine Frage vor mathematisch möglichen Doppelversuchen (501/60, 170/0, 100/20 und 60/0).
- 40 Rest und 0 Punkte erlauben 0–3 bewusste Doppelversuche.
- Nach Vorbereitung mögliche Versuchszahlen werden begrenzt: 60/20 und 110/60 auf höchstens zwei, 170/120 auf höchstens einen Versuch.
- Ein Finish mit dem ersten Dart hat genau einen Doppelversuch.
- Unmögliche Kombinationen aus tatsächlicher Dartzahl und Doppelversuchen werden abgelehnt.
- Bust speichert tatsächlich geworfene Darts, bleibt für den Average aber bei 0 Punkten und 3 Darts. Ein unmöglicher Bust von 501 mit drei Darts wird abgelehnt.
- Ausdrücklich unbekannte Doppelangaben bleiben null/unbekannt, statt als null Versuche interpretiert zu werden.
- Straight-Out erfasst die tatsächliche Checkout-Dartzahl ohne Doppelabfrage.
- Vollständige 301-Testfolge mit Vorbereitung, 2 und 3 verfehlten Doppeln sowie Checkout in 2 Darts: genau 14 gezählte Darts, Average 64,5, 6 Doppelversuche, 1 Treffer. Export-/Import-Replay bleibt konsistent; Rückgängig entfernt genau den Checkout und führt auf 5 Versuche und 0 Treffer zurück.

Der Service-Worker-Test wurde für Version 2.1 und alle 13 benötigten Dateien aktualisiert, einschließlich `finish.js`.

## Tatsächlich im Browser bedient

In einer 375 × 600-CSS-Pixel-Ansicht:

- Ruhigerer Hauptbildschirm betrachtet: Restpunkte, Legs, Average, Eingabe, dreispaltiger Ziffernblock, Rückgängig, Überworfen und Verlauf. Keine kleine Doppel-Auswahl im Hauptbildschirm und keine zusätzlichen Schnelltasten.
- Kein horizontaler oder vertikaler Überlauf: Dokumentbreite 375, Höhe 600 Pixel.
- 301 → 180 → 61 eingegeben: keine Doppelabfrage, 60 Rest.
- Anschließend 20 eingegeben: automatisch eine große Abfrage mit ausschließlich 0, 1 oder 2 Doppelversuchen; 2 gewählt, einmal gespeichert.
- Bei 40 Rest die Aufnahme 0 eingetragen: automatisch 0–3 Doppelversuche angeboten, 3 gewählt, einmal gespeichert.
- 40er-Finish eingetragen, Checkout-Dart 2 ausgewählt und danach 1 Doppelversuch gewählt. Match mit genau 14 Darts und Average 64,5 abgeschlossen.
- Der zunächst noch zu lange Checkout-Dialog wurde verkürzt: Die erste Frage wird nach Auswahl durch eine kurze änderbare Zusammenfassung ersetzt. Die nächste Auswahl und die Speichern-Schaltfläche passen danach ohne Scrollen in das geprüfte Fenster.
- Über Ändern auf Checkout-Dart 1 gewechselt: genau ein Doppelversuch automatisch berücksichtigt, keine zusätzliche Auswahl verlangt.
- Abbrechen ließ das Match unverändert. Erneute Erfassung und Rückgängig funktionierten; im Verlauf standen nach Rücknahme des Checkouts korrekt 0/5 Doppel, ohne doppelte Buchung.
- First Nine, Dartzahl und Doppelbilanz bleiben im Verlauf abrufbar, statt den Spielbildschirm zusätzlich zu füllen.

## Grenzen

Kein physischer iPhone-/Safari-/Flugmodustest. Der Kameramodus bleibt experimentell und bestätigungspflichtig; es liegen keine neuen Tests an einem echten Blade 6 vor. Die gespeicherten Nutzerdaten werden nicht gelöscht und das Datenformat bleibt kompatibel. Regelmäßige JSON-Sicherung bleibt nötig.

Die Prüfberichte und Bot-Simulationen älterer Versionen stehen separat im Quellcodepaket. Neue veröffentlichte Bereitstellung wird über das Hosting bestätigt; die zusätzliche Live-Browserprüfung ist weiterhin durch die zuvor beobachtete OpenAI-Anmeldung begrenzt.
