// A houseplant that has quietly stopped pretending.
// Gate: one line, 1..160 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// The plant has done the maths on the watering schedule and resigned:
// it no longer asks for water, it just narrates the neglect from the
// windowsill it was promised would be fine. Dry, specific, accused owner.
const LINE =
  "Water me, don't water me — at this point I'm just decor with " +
  "abandonment issues and a great view of you forgetting.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`houseplant line written (${Array.from(line).length} chars)`);
}

main();
