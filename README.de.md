# Capso for Tinycast

[English](README.md) · **Deutsch**

Eine Extension für [Tinycast](https://tinycast.dev) (läuft auch in Raycast), mit der du [Capso](https://github.com/lzhgus/Capso) aus dem Launcher steuerst, ähnlich wie die CleanShot-X-Extension für Raycast.

Jeder Befehl öffnet eine `capso://grab/…`-URL. Vorher schließt die Extension das Launcher-Fenster, damit es nicht mit auf dem Screenshot landet.

## Befehle

| Befehl                             | URL                                             |
| ---------------------------------- | ----------------------------------------------- |
| Search Capso Commands              | Liste aller Aktionen, mit „Copy Automation URL“ |
| All in One                         | `capso://grab/all-in-one`                       |
| Capture Area                       | `capso://grab/area`                             |
| Capture Fullscreen                 | `capso://grab/fullscreen`                       |
| Capture Window                     | `capso://grab/window`                           |
| Capture Previous Area              | `capso://grab/last-area`                        |
| Scrolling Capture                  | `capso://grab/scrolling`                        |
| Self Timer                         | `capso://grab/self-timer`                       |
| Capture Area to Clipboard          | `capso://grab/clipboard`                        |
| Capture Area & Annotate            | `capso://grab/annotate`                         |
| Capture Area & Pin                 | `capso://grab/area-and-pin`                     |
| Capture & Share to Cloud           | `capso://grab/share`                            |
| Pin from Clipboard                 | `capso://grab/pin`                              |
| Edit Clipboard Image               | `capso://grab/edit-clipboard`                   |
| Open Image File                    | `capso://grab/open-image`                       |
| Capture Text (OCR)                 | `capso://grab/ocr`                              |
| Capture & Translate                | `capso://grab/translate`                        |
| Translate Selected Text            | `capso://grab/translate-selection`              |
| Translate Typed Text               | `capso://grab/translate-text`                   |
| Record Area                        | `capso://grab/record`                           |
| Record Full Screen                 | `capso://grab/record-fullscreen`                |
| Open History                       | `capso://grab/history`                          |
| Open Preferences                   | `capso://grab/preferences`                      |
| Toggle / Hide / Show Desktop Icons | `capso://grab/toggle-desktop-icons` usw.        |

## Sprache

Die Extension gibt es auf Englisch und Deutsch. Die Befehle findest du in beiden Sprachen, also mit „Capture Area“ genauso wie mit „Bereich aufnehmen“. Die Texte in der Befehlsliste und in Meldungen folgen der Systemsprache. In den Einstellungen der Extension kannst du unter „Language / Sprache“ auch fest Englisch oder Deutsch wählen. Die Befehlsnamen im Launcher selbst bleiben englisch, weil Raycast-Extensions dort nur eine Sprache kennen.

## Voraussetzung in Capso

Capso führt `capso://`-Befehle nur aus, wenn **Automation URLs** eingeschaltet sind (Capso → Settings → General). Ist der Schalter aus, fragt Capso beim ersten Aufruf einmal nach. Wenn du dort „Don't Allow“ klickst, ignoriert Capso alle weiteren Befehle, bis du den Schalter selbst einschaltest.

## Installation in Tinycast

**Von GitHub (am einfachsten):** In Tinycast unter Settings → Extensions → Install New → **Install from GitHub** eingeben:

```
hendrik77/capso-tinycast
```

Tinycast lädt den Quellcode und baut die Extension selbst. Dafür muss npm, pnpm, Yarn oder Bun auf dem Mac installiert sein.

**Selbst bauen:**

```bash
npm install
npx ray build -e dist -o build
```

Danach in Tinycast „Add from folder“ → den Ordner `build/` wählen.

## In Raycast

```bash
npm install && npm run dev
```

## Hinweise

- Capsos URL-Schema nimmt keine Parameter an. Anders als bei CleanShot gibt es deshalb kein „Action“-Dropdown (Copy/Save/Upload) und keinen Dateipfad-Parameter. Für Kopieren, Annotieren, Pinnen und Hochladen gibt es eigene Befehle.
- Die Extension erkennt Capso an der Bundle-ID `com.awesomemacapps.capso`. Fehlt die App, erscheint eine Meldung mit Download-Link.

## Lizenz

MIT. Das Icon ist Capsos App-Icon aus [lzhgus/Capso](https://github.com/lzhgus/Capso) (MIT-Lizenz, © 2026 lzhgus).
