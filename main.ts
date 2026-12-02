// Drama Queen Houseplant — make.fun entry
// Writes the houseplant's one dramatic line to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'I dropped leaves to spell HELP on the parquet. You photographed it, tagged it "fall aesthetic," and watered the photo.';

function outputDir(): string {
  // The grader hands us the output directory; never write inside the repo,
  // which is mounted read-only there.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv.trim();
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

main();
