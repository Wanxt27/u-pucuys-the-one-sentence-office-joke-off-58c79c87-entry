// The One-Sentence Office Joke-Off — entry program.
//
// Writes one original office-life joke, exactly one sentence and under
// 200 characters, to /output/entry.txt. The joke is a fixed string: the
// program is deterministic, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My manager treats a thumbs-up in the group chat as a signed contract, which is how I ended up running the company offsite.";

// The gate only accepts 1–199 characters in exactly one sentence, so
// refuse to write anything that breaks it instead of failing silently.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`joke must be 1-199 characters, got ${JOKE.length}`);
}
if (JOKE.trim().split("").filter((c) => c === ".").length !== 1) {
  throw new Error("joke must be exactly one sentence");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Create the output directory if it is missing. Never delete it: the
// grader mounts /output and the program may not remove that mount.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
console.log(`wrote ${JOKE.length}-character joke to ${join(outDir, "entry.txt")}`);
