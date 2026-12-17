import { runCapso } from "./capso";

export default async function Command() {
  await runCapso("record-fullscreen");
}
