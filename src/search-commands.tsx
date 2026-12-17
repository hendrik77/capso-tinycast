import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { ACTIONS } from "./actions";
import { capsoURL, runCapso } from "./capso";
import { language, strings } from "./i18n";

export default function Command() {
  const lang = language();
  const other = lang === "de" ? "en" : "de";
  const t = strings();

  return (
    <List searchBarPlaceholder={t.searchPlaceholder}>
      {ACTIONS.map((action) => (
        <List.Item
          key={action.path}
          icon={{ source: "command-icon.png" }}
          title={action.title[lang]}
          subtitle={action.description[lang]}
          // Match both languages, whichever is shown.
          keywords={[action.title[other], action.path]}
          actions={
            <ActionPanel>
              <Action title={t.run} icon={Icon.Camera} onAction={() => runCapso(action.path)} />
              <Action.CopyToClipboard title={t.copyURL} content={capsoURL(action.path)} />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}
