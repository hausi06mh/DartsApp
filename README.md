# Sebastians Oche 2.1

Private deutsche Steeldarts-PWA ohne App-Abo. Keine externen Laufzeitbibliotheken, keine Tracker, keine Bildübertragung. Der Host kann beim ersten Öffnen eine ChatGPT-Anmeldung verlangen.

## Start und Update auf dem iPhone

Die bereitgestellte HTTPS-Adresse in Safari öffnen. Ein vorhandenes Spiel bleibt auf demselben Gerät und derselben Adresse gespeichert; der lokale Schlüssel `oche.sebastian.v1` und das kompatible Sicherungsformat bleiben erhalten. **Keine Safari-Daten löschen.** Unter Daten regelmäßig JSON exportieren.

Einmal online neu laden, unter Daten auf „Offline bereit“ achten. Safari → Teilen → Zum Home-Bildschirm. Vom App-Symbol einmal online starten. Installation, Kamera und Flugmodus müssen auf dem echten iPhone geprüft werden; die Browserprüfungen sind kein physischer iOS-Test.

Der neue Spielbildschirm passt sich der verfügbaren Bildschirmhöhe an. Im geprüften 375 × 600-CSS-Pixel-Fenster bleiben Restpunkte, Legs/Sets, Matchaverage, Ziffernblock und Eintragen gemeinsam sichtbar. First Nine, Dartzahl und Doppelbilanz sind unter Verlauf abrufbar, damit der Hauptbildschirm ruhig bleibt. Bei sehr kleinen Höhen unter 520 Pixeln und stark vergrößerter Schrift kann Scrollen zur Bedienbarkeit nötig sein. Die Aufnahmen, Matchdetails und Einstellungen öffnen sich separat.

## Spielen

- 301, 501, 701; Straight-In; Double-Out als Standard, optional Straight-Out.
- Allein, zwei lokale Spieler oder Bot.
- Leg-Matches: genau X feste Legs, First to X oder Best of X (ungerade Zahl).
- Set-Matches: First to / Best of Sets und getrennt First to / Best of Legs je Set. Beispiel: First to 2 Sets, First to 3 Legs je Set.
- Die Anzeige zeigt im Setmodus gewonnene Sets und Legs im aktuellen Set. Die Historie erhält alle Legs mit Setnummer. Der Startspieler wechselt nach jedem Leg.
- Die Summeneingabe besitzt einen eigenen dreispaltigen, vierreihigen Ziffernblock. Die früheren zusätzlichen Schnelltasten wurden entfernt. Keine zusätzliche Smartphone-Tastatur nötig (`inputmode=none`). Eintragen befindet sich direkt neben dem Eingabefeld.
- Bei einem Finish öffnet sich ein einziger Dialog: zuerst den Checkout-Dart wählen, anschließend nur bei Bedarf die Zahl der Doppelversuche. Die erste Auswahl wird danach als kurze änderbare Zeile angezeigt. Ein Checkout mit dem ersten Dart hat automatisch genau einen Doppelversuch; dafür gibt es keine zweite Frage. „Nicht mehr sicher“ lässt Angaben ausdrücklich unbekannt.
- Bei Bust wird ebenfalls der tatsächlich letzte geworfene Dart erfragt und nur bei möglichem Doppelversuch danach gefragt. Für den Average zählt die Aufnahme als 0 Punkte und 3 Darts.
- Einzel-Darts mit Single/Doppel/Triple, Bull und Miss. Drei Darts, Bust oder Checkout buchen automatisch. Angefangene Aufnahmen bleiben gespeichert. Misses auf Doppel vor dem Dart markieren.
- Die Schaltfläche Rückgängig unten nimmt die letzte eigene Aufnahme und eine gegebenenfalls folgende Botantwort zurück. Bei unvollständiger Einzel-Dart-Aufnahme gibt es ein separates Dart-zurück-Symbol.
- Über „Verlauf“ werden Wurfprotokoll und zusätzliche Matchstatistiken geöffnet. Über ••• werden Matchmenü, Matchdetails, neue Matches und Bot-Anpassung erreicht.

## Automatische Doppelabfrage

Das frühere kleine Doppel-Feld unter der Eingabe ist entfernt. Nach dem Eintragen einer Aufnahmesumme prüft die App, ob innerhalb dieser konkreten Aufnahme ein Checkout-Doppel erreicht worden sein kann. Nur dann fragt sie automatisch nach der Zahl der bewussten Versuche, auf Doppel das Leg zu beenden. Beispiele:

- 501 Rest, 60 Punkte: keine Nachfrage.
- 60 Rest, 20 Punkte: Nachfrage nach 0, 1 oder 2 Doppelversuchen.
- 40 Rest, 0 Punkte: Nachfrage nach 0 bis 3 Doppelversuchen.
- 40 ausgecheckt mit Dart 2: eine Auswahl nach 1 oder 2 Doppelversuchen.
- 40 ausgecheckt mit Dart 1: ein Doppelversuch ist eindeutig; keine weitere Auswahl.
- 170 ausgecheckt mit Dart 3: genau ein Checkout-Doppel ist möglich; keine weitere Auswahl.

Die sichtbaren Optionen werden anhand legaler Feldfolgen eingeschränkt, ohne daraus den tatsächlichen Wurfweg zu erfinden. Andere Darts zählen zur Vorbereitung beziehungsweise als übrige Darts; es gibt keine zusätzliche doppelte Erfassung. Du kannst im selben Dialog die Dartzahl ändern oder abbrechen, ohne dass bereits gebucht wird. Erst Speichern bucht die Aufnahme einmalig. Bei nicht sicher bekannten Doppelversuchen bleibt die Angabe unbekannt. Außerhalb möglicher Doppelversuche wird aus einer Summe keine persönliche Zielabsicht abgeleitet; bestehende unbekannte Angaben bleiben unverändert.

Bei Einzel-Darts gibt es keine zusätzliche nachträgliche Summenabfrage. Dort gelten weiterhin die konkret erfassten Felder und die vor dem Dart gesetzte Doppelversuch-Markierung.

## Ruhigerer Bot

Neue Bot-Matches verwenden Modell 2 mit Standardziel 41 und Streuung 10/100. Für Scoringaufnahmen bei mehr als 170 Rest werden echte legale Drei-Dart-Kandidaten erzeugt und anhand eines einstellbaren Punktebandes ausgewählt. Das begrenzt abrupte Wechsel wie 120 → 1 bei geringer Streuung. Keine Punkte werden frei erfunden; jede Aufnahme besitzt die tatsächlichen simulierten Dartfelder und wird mit derselben Spiellogik bewertet.

Nahe dem Finish gelten normale Checkout-/Bust-Möglichkeiten; dort können Nullaufnahmen und höhere Finishes weiterhin vorkommen. Zielaverage und Doppelquote bleiben langfristige Ziele. Auch ein ruhiger Bot ist kein garantierter Punkteschnitt pro Match.

Bereits laufende Spiele behalten ihren bisherigen Bot, damit Stärke und Historie nicht unbemerkt verändert werden. **Im Match ••• → Bot anpassen → Ziel 41, Streuung 10 → Anwenden** aktualisiert den Gegner für alle folgenden Würfe, ohne bisherige Aufnahmen zu löschen. Die Botstärke wird erneut im Web Worker kalibriert. Alte Botereignisse bleiben in Export/Import gültig.

Die Kalibrierung läuft über zehn Proben mit je 700 Legs und eine unabhängige 600-Leg-Anzeigeprobe. Sehr hoher Zielaverage bei sehr schwachen Doppeln kann im Modell unerreichbar sein. Die gemessene Kalibrierprobe steht im Matchmenü.

## Statistik und Training

Average = gesamte gewertete Punkte / gesamte gezählte Darts × 3. Keine ungewichteten Mittel von Matchaverages. First Nine zählt die ersten bis zu neun Darts jedes Legs. Doppelquote und Checkoutquote beruhen nur auf Aufnahmen mit bekannten Versuchszahlen; unbekannte Angaben werden sichtbar gekennzeichnet. Alle erfolgreichen Double-Outs werden auch bei unbekannter Versuchszahl ausgewiesen.

Aufnahmekategorien: **0–20, 21–40, 41–60, 61–80, 81–100, 101–120, 121–140, 141–160, 161–180**. Exakt 20 zählt in die erste, exakt 40 in die zweite Kategorie; keine Doppelzählung. Bereits vorhandene Aufnahmen werden automatisch neu gruppiert.

Filter für Bot, Solo, echte Gegner und Turniere; höchste Finishes, beste Legs, Legdartzahlen, Matchverlauf und Historie. Aktive und pausierte Matches sind bezeichnet. Summeneingaben erzeugen keine fiktiven Feld- oder Präzisionsdaten. Die Gesamtstatistik wertet Spieler 1 aus; im Match haben beide Spieler ihre eigene Übersicht.

Round the Clock bleibt getrennt: genau drei Darts pro Zahl 1–20, nur Singles. Nach jeder Aufnahme 0–3 Treffer eintragen; auch bei null zur nächsten Zahl. Rückgängig, Fortsetzen und Historie sind vorhanden.

## Kamera im normalen Match

Oben im Match auf das **Kamerasymbol** tippen. Das laufende Match bleibt bestehen, der Kamerabereich zeigt oben die aktuellen Reststände. Nach Bestätigung wird der Dart derselben Einzel-Dart-Aufnahme des laufenden Spiels hinzugefügt. Schließen führt zurück zum kompakten Spielbildschirm.

Kamera starr und möglichst frontal befestigen. Vier Kalibrierpunkte außen am Doppelring: oben D20, rechts D6, unten D3, links D11. Leeres Board ruhig als Referenz aufnehmen. Genau einen Dart werfen, Hand entfernen und neuen Dart suchen. Der Algorithmus nutzt lokale Bilddifferenzen, zusammenhängende Konturen und eine Hauptachsenanalyse. Zwei Enden werden als mögliche Spitze angeboten. Die tatsächliche Spitze auswählen oder antippen, Feldwert korrigieren und ausdrücklich bestätigen.

**Experimentell:** Verdeckte Spitzen, Schatten, Drahtreflexe, Licht- oder Kamerabewegung, Perspektive und dichte Gruppen können falsche oder fehlende Vorschläge erzeugen. Keine unbeaufsichtigte automatische Zählung und keine bekannte reale Trefferquote. Kamerafehler blockieren manuelles Spielen nicht. Bilder bleiben im Arbeitsspeicher; Kalibrierpunkte werden lokal gespeichert. Nach Verschieben der Kamera erneut kalibrieren, nach Entfernen der Darts neue Referenz aufnehmen.

## Daten

JSON-Export/Import unter Daten. Import prüft Einstellungen, Ereignisreihenfolge, Regeln, Statistik und Setnummern, bevor er nach Bestätigung den lokalen Stand ersetzt. Sicherungen aus Version 1 werden kompatibel eingelesen. Keine Cloud-Synchronisierung. iOS kann lokale Websitedaten entfernen; regelmäßige Sicherung ist notwendig.

## Entwicklung und eigener HTTPS-Host

Node.js 20 oder neuer für Tests, keine Paketinstallation nötig:

```sh
npm test
node tests/bot-v2-report.js
python3 -m http.server 8080 --directory dist
```

Für Desktop-Lokaltests `http://localhost:8080`. Für iPhone-Installation und Kamera den Ordner `dist/` unverändert über HTTPS bereitstellen. Die Datei `.openai/hosting.json` gehört zur privaten Sites-Bereitstellung; auf anderen Static-Hosts wird sie nicht benötigt.

- `engine.js`: Regeln, Legs/Sets, Statistik, Bot und Sicherungsprüfung.
- `app.js`, `style.css`, `index.html`: Oberfläche und Bedienung.
- `camera.js`: lokale Bildanalyse und Boardgeometrie.
- `storage.js`: kompatible lokale Daten und Sicherungen.
- `finish.js`: mögliche Checkout-Doppelversuche, automatische Abfrage und Prüfung der Eingaben.
- `bot-worker.js`: Kalibrierung ohne Blockieren des UI-Threads.
- `sw.js`, Manifest, Icons: Offline und Installation.
- `tests/`: reproduzierbare Prüfungen, Ergebnisse und Simulationsdaten.

Cacheversion in `sw.js` und Statuscheck in `app.js` gemeinsam ändern. Version 2.1 verwendet `oche-v2.1.0`. Beim Update werden nur alte Oche-Dateicaches ersetzt, keine Spielstände gelöscht. Datenformat bleibt Version 1; Appversion und Datenschema sind absichtlich getrennt.
