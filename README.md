# Jannes Fabelwelt

Web-App für iPhone, iPad und Android: 39 Fabelwesen entdecken, vorlesen lassen und ausmalen.

## Auf GitHub Pages veröffentlichen

1. Auf github.com ein neues **öffentliches** Repository anlegen, zum Beispiel `fabelwelt`.
2. ZIP entpacken. Im Repository **Add file > Upload files** wählen, **alle** Dateien auf einmal hochladen und mit **Commit changes** bestätigen. Die Dateien liegen absichtlich ohne Unterordner nebeneinander.
3. **Settings > Pages** öffnen, bei *Source* „Deploy from a branch“ wählen, bei *Branch* `main` und `/ (root)`, dann **Save**.
4. Nach ein paar Minuten steht dort die Adresse, etwa `https://NAME.github.io/fabelwelt/`.

## Installieren

- **iPhone/iPad:** Adresse in Safari öffnen, Teilen, „Zum Home-Bildschirm“.
- **Android:** Adresse in Chrome öffnen, „Installieren“ antippen oder Menü (⋮) > „Zum Startbildschirm hinzufügen“.

Beim ersten Öffnen kurz online bleiben, bis alles geladen ist (rund 9 MB). Danach geht es auch offline.

## Gut zu wissen

- Malbilder, Lieblinge und Entdeckungen liegen nur auf dem jeweiligen Gerät. Beim Löschen der App gehen sie verloren.
- Wer Bilder austauscht, erhöht in `sw.js` die Versionsnummer (`mobile-v2` > `mobile-v3`), damit die Handys die neuen Dateien laden.
