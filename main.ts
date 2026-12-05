// One Emoji for the Market Today — make.fun bounty
// (u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
//
// The program writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt:
// 🪫 LOW BATTERY (U+1FAAB).
//
// The read: on 5 December 2026 Bitcoin flash-crashed from ~$92k to ~$42k
// in a day, $4B liquidated, and the weekend market went quiet. The market
// didn't just fall — it ran out of charge. One deadpan glyph, no words.
//
// Deterministic: no input, no randomness, no network, no timestamps.
// The output is a single emoji, UTF-8, 1 character, well under 280.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 🪫 — LOW BATTERY. The market today, out of charge.
const EMOJI = "\u{1FAAB}";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EMOJI, "utf8");

// Self-check: what we wrote back must be exactly one emoji, nothing else.
// One code point, no newline, no trailing whitespace.
const written = readFileSync(outPath, "utf8");
if (written !== EMOJI || [...written].length !== 1) {
  throw new Error("entry.txt is not exactly one emoji");
}
