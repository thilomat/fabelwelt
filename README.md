# Jannes Fabelwelt

Web-App für iPhone, iPad und Android: 135 Fabelwesen aus aller Welt entdecken, vorlesen lassen und ausmalen.

## Auf GitHub Pages veröffentlichen

1. Auf github.com ein neues **öffentliches** Repository anlegen, zum Beispiel `fabelwelt`.
2. ZIP entpacken. Im Repository **Add file > Upload files** wählen, **alle** Dateien auf einmal hochladen und mit **Commit changes** bestätigen. Die Dateien liegen absichtlich ohne Unterordner nebeneinander.
3. **Settings > Pages** öffnen, bei *Source* „Deploy from a branch“ wählen, bei *Branch* `main` und `/ (root)`, dann **Save**.
4. Nach ein paar Minuten steht dort die Adresse, etwa `https://NAME.github.io/fabelwelt/`.

## Neu in Version 3.1
- Alle 135 Geschichten wurden zu eigenständigen, behutsamen Gute-Nacht-Geschichten mit etwa zwei Minuten Vorlesezeit erweitert. Ab 7 Jahren erscheint ein zusätzlicher Absatz (Handlung oder Hintergrund).
- Steckbrief und Geschichte haben unabhängige Starttasten. Die Geschichte startet nie automatisch. Beim Erzählen stehen Pause, Fortsetzen und Stoppen sowie eine Abschnittsanzeige zur Verfügung.
- Das Vorlesen nutzt die deutsche Systemstimme des Browsers bzw. Geräts. Je nach Gerät und installierter Stimme kann es offline verfügbar sein. Beim Fortsetzen wird der aktuelle kurze Satzabschnitt wiederholt.
- Farben, Illustrationen, Malbilder, Favoriten und gespeicherter Fortschritt bleiben unverändert.

## Neu in Version 3.0
- 135 individuell aus den Farbillustrationen abgeleitete Paletten, zusätzliche freie Farbwahl und Pipette im Original.
- Drei Ansichten im Malatelier: eigenes Bild, Vergleich und Original; auf schmalen Geräten wird der Vergleich gestapelt.
- Jede Figur besitzt eine sanfte Geschichte ab etwa 4 Jahren und eine erweiterte Fassung ab etwa 7 Jahren, optional per Browserstimme vorlesbar.
- Die zweite Stufe ergänzt Handlung, kulturellen Hintergrund und Verständnisfragen. Die Elterninformationen trennen freie Fabeln, adaptierte Überlieferung und dokumentierte Quellen.
- Alle Daten sind im HTML enthalten, damit die App auch bei einem Cache-Wechsel funktioniert. Die gleichen Daten sind zusätzlich in stories.json für die Weiterentwicklung enthalten.
- Die bestehende Malbild-Datenbank sowie Favoriten und Fortschritte werden nicht umbenannt.

## Neu in Version 2.0

- 96 zusätzliche niedliche Wesen, insgesamt 135 Farbillustrationen und 135 Malvorlagen.
- Kontinentfilter, alternative Namen in der Suche, Zufallsauswahl und ergänztes Sagenwissen für Erwachsene.
- Bisherige Malbilder, Favoriten, Entdeckungsfortschritte und Installationseinstellungen bleiben auf demselben Gerät erhalten.
- Alle 39 bisherigen Motive behalten ihre ursprüngliche Reihenfolge und Dateinamen.

## Installieren

- **iPhone/iPad:** Adresse in Safari öffnen, Teilen, „Zum Home-Bildschirm“.
- **Android:** Adresse in Chrome öffnen, „Installieren“ antippen oder Menü (⋮) > „Zum Startbildschirm hinzufügen“.

Beim ersten Öffnen kurz online bleiben, bis alles geladen ist (rund 22 MB). Danach geht es auch offline.

## Gut zu wissen

- Malbilder, Lieblinge und Entdeckungen liegen nur auf dem jeweiligen Gerät. Beim Löschen der App gehen sie verloren.
- Wer Bilder austauscht, erhöht in `sw.js` die Versionsnummer (`mobile-v5` > `mobile-v6`), damit die Handys die neuen Dateien laden.
