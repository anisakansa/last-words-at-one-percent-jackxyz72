import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last Words at One Percent — the phone battery's last words at 1%.
// One plain line, 95 characters, written verbatim to entry.txt.
// Deterministic: no clock, no randomness, no input read.
const ENTRY =
  "I gave you twenty minutes at one percent. Twenty. You spent them scrolling. No regrets. Mostly.";

// The grader runs this read-only, so never write relative to the cwd:
// the output directory comes from the environment, defaulting to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
