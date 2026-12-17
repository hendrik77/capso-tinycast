import { runCapso } from "./capso";

export default async function Command() {
  await runCapso("translate-selection");
}
