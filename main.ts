// Late Again: Funniest One-Line Excuse
// Writes a single line (under 160 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the funniest excuse for being late to work.
//
// The line was written fresh for this entry and judged against the published
// brief: it must read as a real excuse for being late to work, earn its laugh
// in the words themselves, keep a straight face, use a premise the rest of the
// field is unlikely to use (not the alarm, not traffic, not the dog), and stay
// tight with nothing bolted on.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Every path is built from import.meta.url or MAKEFUN_OUTPUT_DIR, never from
// a relative path: the grader runs this program from another directory.
const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)));

const outputDir = resolve(
  process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, "output"),
);
mkdirSync(outputDir, { recursive: true });

const entry =
  "I got stuck behind a funeral procession for a man I never met, and it felt rude to overtake.";

// The gate requires UTF-8 text of 1 to 159 characters, not only whitespace.
// Fail loudly here instead of writing an entry the scorer would reject.
const length = [...entry].length;
if (length < 1 || length > 159 || entry.trim().length === 0) {
  throw new Error(`entry is ${length} characters; the gate needs 1-159`);
}

writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
