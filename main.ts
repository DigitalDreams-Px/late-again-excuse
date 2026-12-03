// Late Again: Funniest One-Line Excuse
// Writes one funny one-line excuse for being late to work to /output/entry.txt.
// Stdlib only; no network, no input files.
// One-liner excuse: a toddler, a toy oven, and car keys.
// Kept as a single sentence so the output stays one line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My toddler hid my car keys in her toy oven, and I only found them when the play-dough started to smell like it was baking.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
