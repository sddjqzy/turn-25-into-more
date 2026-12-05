// Turn $25 Into More in 7 Days: One Line
// Writes the one-line plan to /output/entry.txt (program/v1).
// The plan is a fixed, deterministic string: no input, no network, no
// randomness, so repeated runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 235 characters (gate: 1-240). A thrift-store flip:
// Day 1 buys five branded items, lists them the same night, keeps $5 for
// bus fare; three sales by Day 7 turn $25 into $36-45, and anything unsold
// gets cut to $8 on Day 5 instead of sitting.
const ENTRY =
  "Day 1: spend $20 at thrift stores on five branded items (~$4 each: jackets, mugs, games), list them that night on Facebook Marketplace at $12-15 each, keep $5 for bus fare; sell three by Day 7 for $36-45, and cut unsold to $8 on Day 5.";

// Fail fast if the line ever drifts outside the gate (1-240 chars,
// not only whitespace) instead of writing an entry the scorer rejects.
if (ENTRY.length < 1 || ENTRY.length > 240 || !ENTRY.trim()) {
  throw new Error(
    `entry must be 1-240 non-blank characters, got ${ENTRY.length}`,
  );
}

// The grader mounts /output; OUTPUT_DIR only lets a local run point
// somewhere writable for validation. Default stays /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

console.log(ENTRY);
