import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const distressSignal = "My dying leaves spelled HELP, Brenda.";
const brendaResponse = "You tagged it 'fall aesthetic,' watered the photo.";
const newCaretaker = "The neighbour waters me now.";
const closingBeat = "She brought a can.";

const complaint = [distressSignal, brendaResponse, newCaretaker, closingBeat].reduce(
  (acc, beat, i) => (i === 0 ? beat : `${acc} ${beat}`),
  "",
);

if (complaint.length < 1 || complaint.length > 280) {
  throw new Error(`entry length out of range: ${complaint.length}`);
}

const OUTPUT_NAME = "entry.txt";

function writeEntry(text: string): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), text, "utf8");
  console.log(`wrote ${text.length} chars`);
}

writeEntry(complaint);
