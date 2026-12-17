import { closeMainWindow, getApplications, open, showToast, Toast } from "@raycast/api";
import { strings } from "./i18n";

export const CAPSO_BUNDLE_ID = "com.awesomemacapps.capso";
const DOWNLOAD_URL = "https://github.com/lzhgus/Capso/releases/latest";

export async function isCapsoInstalled(): Promise<boolean> {
  try {
    const apps = await getApplications();
    return apps.some((app) => app.bundleId === CAPSO_BUNDLE_ID);
  } catch {
    // If the launcher can't list apps, let macOS decide whether the URL opens.
    return true;
  }
}

export function capsoURL(path: string): string {
  return `capso://grab/${path}`;
}

/** Opens `capso://grab/<path>`. Closes the launcher first so it never ends up in the capture. */
export async function runCapso(path: string): Promise<void> {
  if (!(await isCapsoInstalled())) {
    const t = strings();
    await showToast({
      style: Toast.Style.Failure,
      title: t.notInstalledTitle,
      message: t.notInstalledMessage,
      primaryAction: {
        title: t.download,
        onAction: () => open(DOWNLOAD_URL),
      },
    });
    return;
  }

  await closeMainWindow({ clearRootSearch: true });
  await open(capsoURL(path));
}
