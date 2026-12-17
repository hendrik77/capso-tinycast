import { runCapso } from "./capso";

export default async function Command() {
  await runCapso("edit-clipboard");
}
