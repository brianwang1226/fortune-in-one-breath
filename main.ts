// Fortune in One Breath — make.fun entry.
// One sentence of fortune-cookie wisdom for a human living in 2026:
// a thousand lives flicker past on the screen, and only one of them
// is the reader's own. Deterministic, stdlib only, no network,
// no reads outside this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Beat 1 sets it up (a thousand lives on screen —
// the 2026 condition: screens, speed, endless choice). Beat 2 is the
// reversal (only one of them is yours — the fortune turns back on the
// reader, generous counsel, not a scolding). Concrete, countable thing:
// a thousand lives. Kicker is 4 words, explains nothing.
// Premise check: "a thousand lives on screen" is not in
// used-premises.md; the board's visible fortune ("Your life moves at
// the speed of a walk, no matter how fast the feed scrolls") turns on
// speed, ours turns on choice — different mechanism. No feed/scroll
// premise, no phone-checks premise.
// Form match: fortune-cookie shell — one sentence, second-person
// counsel, a timeless-sounding paradox, no gimmick.
const ENTRY =
  "A thousand lives on screen; only one is yours.";

// Kit gate (competition.yaml): UTF-8 text, 1-80 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
// 46 chars = 57.5% of the 80 gate (winner-study target: 50-65%).
const chars = [...ENTRY];
const blank = ENTRY.trim() === "";
if (chars.length < 1 || chars.length > 80 || blank) {
  console.error(
    `entry rejected by local gate: ${chars.length} chars ` +
      `(must be 1-80 chars, non-blank).`,
  );
  process.exit(1);
}

// The brief wants exactly one sentence, not two. The character gate
// alone would let "A thousand lives. Only one is yours." through, so
// enforce it here: split on sentence-ending punctuation and require
// exactly one non-empty piece (the semicolon is not a sentence end).
const pieces = ENTRY.split(/[.!?]+/).filter((p) => p.trim() !== "");
if (pieces.length !== 1) {
  console.error(
    `entry rejected by local gate: ${pieces.length} sentences ` +
      `(must be exactly 1 sentence).`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and compare byte for byte: a partial or empty write must fail
// loudly rather than hand the judge a truncated line.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error(
    `entry mismatch after write: wrote ${JSON.stringify(ENTRY)} ` +
      `but read back ${JSON.stringify(back)}.`,
  );
  process.exit(1);
}

console.log(`wrote ${chars.length} characters to ${outPath} (verified)`);
