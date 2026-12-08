// The Office One-Liner Open — one sharp, original office joke.
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters, not only whitespace.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The office plant died the same week HR called us a family, and nobody's watered the replacement since — we're all just waiting to see who gets blamed first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to entry.txt`);
