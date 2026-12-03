// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line to /output/entry.txt: a specific end-of-the-world day
// plus a short funny reason. Deterministic: same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "February 29, 2032: the world ends when the leap day overshoots and lands on a date that doesn't exist, taking us with it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
