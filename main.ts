// Write the Letter a Friend Needs After Their First Crypto Mistake —
// make.fun entry program.
//
// Writes the short letter stored in entry.txt next to this file to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Deterministic: fixed text, no clock, no randomness, no network.
// The grader runs the program twice; both runs write the same bytes.
// Node 22, standard library only.
//
// Gate, checked before any write (a bad letter exits non-zero, writes nothing):
//   - non-blank after trimming surrounding whitespace
//   - 1-700 characters (String.length on the trimmed text)
//   - newlines allowed: the gate is a character count, not one line, so
//     the letter keeps its three paragraphs — the breaks mark the turn
//     from feeling, to shared experience, to the one lesson and the ending
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 700;

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (text.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (text.length > MAX_CHARS) {
  console.error(
    `error: entry is ${text.length} characters, max ${MAX_CHARS}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${text.length} characters to ${outPath}`);
