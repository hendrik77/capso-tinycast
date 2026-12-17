import type { Language } from "./i18n";

export type CapsoAction = {
  path: string;
  command: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
};

export const ACTIONS: CapsoAction[] = [
  {
    path: "all-in-one",
    command: "all-in-one",
    title: { en: "All in One", de: "Alles in einem" },
    description: { en: "Open Capso's all-in-one capture mode", de: "Capsos All-in-One-Aufnahmemodus öffnen" },
  },
  {
    path: "area",
    command: "capture-area",
    title: { en: "Capture Area", de: "Bereich aufnehmen" },
    description: { en: "Capture a selected area", de: "Einen ausgewählten Bereich aufnehmen" },
  },
  {
    path: "fullscreen",
    command: "capture-fullscreen",
    title: { en: "Capture Fullscreen", de: "Vollbild aufnehmen" },
    description: { en: "Capture the whole screen", de: "Den ganzen Bildschirm aufnehmen" },
  },
  {
    path: "window",
    command: "capture-window",
    title: { en: "Capture Window", de: "Fenster aufnehmen" },
    description: { en: "Capture a single window", de: "Ein einzelnes Fenster aufnehmen" },
  },
  {
    path: "last-area",
    command: "capture-previous-area",
    title: { en: "Capture Previous Area", de: "Vorherigen Bereich aufnehmen" },
    description: {
      en: "Capture the previously selected area again",
      de: "Den zuletzt gewählten Bereich erneut aufnehmen",
    },
  },
  {
    path: "scrolling",
    command: "scrolling-capture",
    title: { en: "Scrolling Capture", de: "Scroll-Aufnahme" },
    description: { en: "Capture a scrolling page", de: "Eine scrollende Seite aufnehmen" },
  },
  {
    path: "self-timer",
    command: "self-timer",
    title: { en: "Self Timer", de: "Selbstauslöser" },
    description: { en: "Capture after a countdown", de: "Nach einem Countdown aufnehmen" },
  },
  {
    path: "clipboard",
    command: "capture-area-to-clipboard",
    title: { en: "Capture Area to Clipboard", de: "Bereich in Zwischenablage" },
    description: {
      en: "Capture an area straight to the clipboard",
      de: "Einen Bereich direkt in die Zwischenablage aufnehmen",
    },
  },
  {
    path: "annotate",
    command: "capture-area-and-annotate",
    title: { en: "Capture Area & Annotate", de: "Bereich aufnehmen & annotieren" },
    description: {
      en: "Capture an area and open it in the annotator",
      de: "Einen Bereich aufnehmen und im Editor öffnen",
    },
  },
  {
    path: "area-and-pin",
    command: "capture-area-and-pin",
    title: { en: "Capture Area & Pin", de: "Bereich aufnehmen & anheften" },
    description: {
      en: "Capture an area and pin it to the screen",
      de: "Einen Bereich aufnehmen und auf dem Bildschirm anheften",
    },
  },
  {
    path: "share",
    command: "capture-area-and-share",
    title: { en: "Capture & Share to Cloud", de: "Aufnehmen & in Cloud teilen" },
    description: { en: "Capture an area and upload it", de: "Einen Bereich aufnehmen und hochladen" },
  },
  {
    path: "pin",
    command: "pin-from-clipboard",
    title: { en: "Pin from Clipboard", de: "Aus Zwischenablage anheften" },
    description: {
      en: "Pin the clipboard image to the screen",
      de: "Das Bild aus der Zwischenablage auf dem Bildschirm anheften",
    },
  },
  {
    path: "edit-clipboard",
    command: "edit-clipboard-image",
    title: { en: "Edit Clipboard Image", de: "Bild aus Zwischenablage bearbeiten" },
    description: {
      en: "Open the clipboard image in the annotator",
      de: "Das Bild aus der Zwischenablage im Editor öffnen",
    },
  },
  {
    path: "open-image",
    command: "open-image",
    title: { en: "Open Image File", de: "Bilddatei öffnen" },
    description: { en: "Open an image file in Capso", de: "Eine Bilddatei in Capso öffnen" },
  },
  {
    path: "ocr",
    command: "capture-text",
    title: { en: "Capture Text (OCR)", de: "Text erkennen (OCR)" },
    description: { en: "Recognize text in a selected area", de: "Text in einem ausgewählten Bereich erkennen" },
  },
  {
    path: "translate",
    command: "capture-and-translate",
    title: { en: "Capture & Translate", de: "Aufnehmen & übersetzen" },
    description: {
      en: "Recognize and translate text in a selected area",
      de: "Text in einem Bereich erkennen und übersetzen",
    },
  },
  {
    path: "translate-selection",
    command: "translate-selected-text",
    title: { en: "Translate Selected Text", de: "Markierten Text übersetzen" },
    description: { en: "Translate the currently selected text", de: "Den gerade markierten Text übersetzen" },
  },
  {
    path: "translate-text",
    command: "translate-typed-text",
    title: { en: "Translate Typed Text", de: "Eingegebenen Text übersetzen" },
    description: { en: "Open the translator to type text", de: "Den Übersetzer zum Eintippen öffnen" },
  },
  {
    path: "record",
    command: "record-screen",
    title: { en: "Record Area", de: "Bereich aufzeichnen" },
    description: { en: "Record a selected area of the screen", de: "Einen ausgewählten Bildschirmbereich aufzeichnen" },
  },
  {
    path: "record-fullscreen",
    command: "record-fullscreen",
    title: { en: "Record Full Screen", de: "Vollbild aufzeichnen" },
    description: { en: "Record the whole screen", de: "Den ganzen Bildschirm aufzeichnen" },
  },
  {
    path: "history",
    command: "open-history",
    title: { en: "Open History", de: "Verlauf öffnen" },
    description: { en: "Show the screenshot history", de: "Den Screenshot-Verlauf anzeigen" },
  },
  {
    path: "preferences",
    command: "open-preferences",
    title: { en: "Open Preferences", de: "Einstellungen öffnen" },
    description: { en: "Open Capso's settings", de: "Capsos Einstellungen öffnen" },
  },
  {
    path: "toggle-desktop-icons",
    command: "toggle-desktop-icons",
    title: { en: "Toggle Desktop Icons", de: "Schreibtisch-Symbole umschalten" },
    description: { en: "Toggle desktop icon visibility", de: "Sichtbarkeit der Schreibtisch-Symbole umschalten" },
  },
  {
    path: "hide-desktop-icons",
    command: "hide-desktop-icons",
    title: { en: "Hide Desktop Icons", de: "Schreibtisch-Symbole ausblenden" },
    description: { en: "Hide desktop icons", de: "Schreibtisch-Symbole ausblenden" },
  },
  {
    path: "show-desktop-icons",
    command: "show-desktop-icons",
    title: { en: "Show Desktop Icons", de: "Schreibtisch-Symbole einblenden" },
    description: { en: "Show desktop icons", de: "Schreibtisch-Symbole einblenden" },
  },
];
