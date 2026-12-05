// Sell a Comb to a Bald Man in One Line — make.fun entry.
// Writes the one-line sales pitch to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The Gentleman's Last Stand fine-tooth comb \u2014 $12. Your scalp retired early, but your fourteen eyebrow and beard hairs still report for duty daily; give the survivors the tool they deserve.";

const MAX_CHARS = 199;
if (LINE.length > MAX_CHARS) {
  console.error(`Entry is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
  process.exit(1);
}
if (!/\$\d+/.test(LINE)) {
  console.error("Entry must name a price");
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");
chmodSync(entryPath, 0o644);
console.log(`Wrote ${entryPath} (${LINE.length} chars)`);
