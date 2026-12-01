// The Funniest Excuse for Skipping a Meeting — v2.
//
// The program writes one line to /output/entry.txt and nothing else:
// no trailing newline, no decoration. The gate accepts UTF-8 text of
// 1 to 140 characters, so the file holds exactly the line.
//
// The only lever this version pulls, and the only thing that changed
// from v1: the excuse itself. v1 blamed the camera, a joke with no
// incident in it. This one has a real mishap — stuck in an elevator
// for forty minutes — and ends deadpan: the lift ride was the best
// meeting of the year.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I missed the meeting — I was stuck in the elevator for forty minutes, which was the best meeting I've attended all year.";

// Guard the gate: count the way the scorer counts, in code points, so
// the em dash counts as one character, and refuse to write anything
// the gate would reject.
const excuseLength = [...EXCUSE].length;
if (excuseLength < 1 || excuseLength > 140) {
  throw new Error(
    `excuse is ${excuseLength} characters, outside the gate's 1-140`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
