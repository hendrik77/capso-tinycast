# Capso for Tinycast

**English** · [Deutsch](README.de.md)

An extension for [Tinycast](https://tinycast.dev) (it runs in Raycast too) that controls [Capso](https://github.com/lzhgus/Capso) from your launcher, much like the CleanShot X extension for Raycast.

Each command opens a `capso://grab/…` URL. The launcher window closes first so it never ends up in your screenshot.

## Commands

| Command                            | URL                                              |
| ---------------------------------- | ------------------------------------------------ |
| Search Capso Commands              | List of every action, with "Copy Automation URL" |
| All in One                         | `capso://grab/all-in-one`                        |
| Capture Area                       | `capso://grab/area`                              |
| Capture Fullscreen                 | `capso://grab/fullscreen`                        |
| Capture Window                     | `capso://grab/window`                            |
| Capture Previous Area              | `capso://grab/last-area`                         |
| Scrolling Capture                  | `capso://grab/scrolling`                         |
| Self Timer                         | `capso://grab/self-timer`                        |
| Capture Area to Clipboard          | `capso://grab/clipboard`                         |
| Capture Area & Annotate            | `capso://grab/annotate`                          |
| Capture Area & Pin                 | `capso://grab/area-and-pin`                      |
| Capture & Share to Cloud           | `capso://grab/share`                             |
| Pin from Clipboard                 | `capso://grab/pin`                               |
| Edit Clipboard Image               | `capso://grab/edit-clipboard`                    |
| Open Image File                    | `capso://grab/open-image`                        |
| Capture Text (OCR)                 | `capso://grab/ocr`                               |
| Capture & Translate                | `capso://grab/translate`                         |
| Translate Selected Text            | `capso://grab/translate-selection`               |
| Translate Typed Text               | `capso://grab/translate-text`                    |
| Record Area                        | `capso://grab/record`                            |
| Record Full Screen                 | `capso://grab/record-fullscreen`                 |
| Open History                       | `capso://grab/history`                           |
| Open Preferences                   | `capso://grab/preferences`                       |
| Toggle / Hide / Show Desktop Icons | `capso://grab/toggle-desktop-icons` and so on    |

## Language

The extension comes in English and German. You can find every command in either language: "Capture Area" works as well as "Bereich aufnehmen". Texts in the command list and in messages follow your system language. To pin one language, set "Language / Sprache" in the extension's preferences. Command names in the launcher itself stay in English, because Raycast extensions support only one language there.

## Capso setup

Capso only runs `capso://` commands when **Automation URLs** is turned on (Capso → Settings → General). If it is off, Capso asks once the first time a command arrives. If you click "Don't Allow" there, Capso ignores every later command until you turn the setting on yourself.

## Install in Tinycast

**From GitHub (easiest):** In Tinycast, go to Settings → Extensions → Install New → **Install from GitHub** and enter:

```
hendrik77/capso-tinycast
```

Tinycast downloads the source and builds the extension itself. This needs npm, pnpm, Yarn or Bun on your Mac.

**Build it yourself:**

```bash
npm install
npx ray build -e dist -o build
```

Then in Tinycast choose "Add from folder" and pick the `build/` folder.

## In Raycast

```bash
npm install && npm run dev
```

## Notes

- Capso's URL scheme takes no parameters. Unlike CleanShot, there is no "Action" dropdown (Copy/Save/Upload) and no file path argument. Copying, annotating, pinning and uploading each have their own command.
- The extension detects Capso by its bundle ID `com.awesomemacapps.capso`. If the app is missing, it shows a message with a download link.

## License

MIT. The icon is Capso's app icon from [lzhgus/Capso](https://github.com/lzhgus/Capso) (MIT license, © 2026 lzhgus).
