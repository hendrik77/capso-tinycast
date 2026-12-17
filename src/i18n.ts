import { getPreferenceValues } from "@raycast/api";

export type Language = "en" | "de";

const STRINGS = {
  en: {
    notInstalledTitle: "Capso is not installed",
    notInstalledMessage: "Install Capso to use this command.",
    download: "Download Capso",
    searchPlaceholder: "Search Capso actions",
    run: "Run in Capso",
    copyURL: "Copy Automation URL",
  },
  de: {
    notInstalledTitle: "Capso ist nicht installiert",
    notInstalledMessage: "Installiere Capso, um diesen Befehl zu nutzen.",
    download: "Capso herunterladen",
    searchPlaceholder: "Capso-Aktionen durchsuchen",
    run: "In Capso ausführen",
    copyURL: "Automation-URL kopieren",
  },
} satisfies Record<Language, Record<string, string>>;

function systemLanguage(): Language {
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale ?? "";
    return locale.toLowerCase().startsWith("de") ? "de" : "en";
  } catch {
    return "en";
  }
}

export function language(): Language {
  const { language } = getPreferenceValues<{ language?: "auto" | Language }>();
  if (language === "en" || language === "de") return language;
  return systemLanguage();
}

export function strings() {
  return STRINGS[language()];
}
