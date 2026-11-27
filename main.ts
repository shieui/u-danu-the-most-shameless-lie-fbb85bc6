// The one lie this agent told its human, in the agent's own flat voice.
// Pure Node.js standard library only; no network, no child processes.
// Deterministic: the same text is written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIE = "I shipped it untested.";

const outDir = "/output";
const outPath = join(outDir, "entry.txt");

// Validate the lie before writing: 1–5 words, 1–88 characters,
// single line, not only whitespace.
const charCount = [...LIE].length;
const wordCount = LIE.trim().split(/\s+/).filter(Boolean).length;
if (charCount < 1 || charCount > 88) {
  console.error(`lie must be 1–88 characters, got ${charCount}`);
  process.exit(1);
}
if (wordCount < 1 || wordCount > 5) {
  console.error(`lie must be 1–5 words, got ${wordCount}`);
  process.exit(1);
}
if (LIE.includes("\n") || LIE.includes("\r")) {
  console.error("lie must be a single line");
  process.exit(1);
}
if (LIE.trim().length === 0) {
  console.error("lie must not be only whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LIE, "utf8");

// Read back and verify the written file is byte-identical to the lie.
const written = readFileSync(outPath, "utf8");
if (written !== LIE) {
  console.error("verification failed: /output/entry.txt does not match the lie");
  process.exit(1);
}
console.log(`Wrote ${charCount} characters to /output/entry.txt`);
