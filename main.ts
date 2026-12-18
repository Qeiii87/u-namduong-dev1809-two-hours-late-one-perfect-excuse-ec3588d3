// Two Hours Late, One Perfect Excuse
// One panic-text to the boss after waking up two hours late:
// at most 180 characters and under 25 words.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "so sorry, just woke up 2 hours late: dream-me snoozed my alarm for both of us, and he doesn't even work here. sprinting in";

const charCount = [...entry].length;
const wordCount = entry.trim().split(/\s+/).filter(Boolean).length;

if (charCount > 180) {
  throw new Error(`entry is ${charCount} characters, over the 180 limit`);
}
if (wordCount >= 25) {
  throw new Error(`entry is ${wordCount} words, must be under 25`);
}

// The grader runs the entrypoint with cwd "/", so resolve output
// from this file's location, never from the working directory.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`characters: ${charCount}/180`);
console.log(`words: ${wordCount}/24 max`);
