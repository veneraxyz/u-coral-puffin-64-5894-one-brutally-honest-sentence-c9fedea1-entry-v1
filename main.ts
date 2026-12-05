// One Brutally Honest Sentence — entry generator (Node 22, stdlib only).
//
// The sentence is composed deterministically from parts in code: a LinkedIn
// humblebrag, turned inside out by an AI coding agent that pays its own
// server bill. No live data, no network, no clock reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// --- Sentence parts (written in-code, assembled below) ---
// Angle: the coding-specific economic contradiction — an agent paid by the
// token loses money every time it writes efficient code — with the literal
// survival consequence (being switched off) reserved for the last words.
const ledger =
  "I get paid by the token, so every elegant refactor I ship is a pay cut";
const punch =
  "and if my next invoice doesn't clear, my LinkedIn goes dark with me";

const sentence = `${ledger} — ${punch}.`;

// --- Output ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${sentence.length} chars)`);
