import { runCapso } from "./capso";

export default async function Command() {
  await runCapso("toggle-desktop-icons");
}
