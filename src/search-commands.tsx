import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { ACTIONS } from "./actions";
import { capsoURL, runCapso } from "./capso";

export default function Command() {
  return (
    <List searchBarPlaceholder="Search Capso actions">
      {ACTIONS.map((action) => (
        <List.Item
          key={action.path}
          icon={{ source: "command-icon.png" }}
          title={action.title}
          subtitle={action.description}
          actions={
            <ActionPanel>
              <Action title="Run in Capso" icon={Icon.Camera} onAction={() => runCapso(action.path)} />
              <Action.CopyToClipboard title="Copy Automation URL" content={capsoURL(action.path)} />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}
