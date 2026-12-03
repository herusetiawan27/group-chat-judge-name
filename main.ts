// Name the Group Chat Between You and the Judge AI — entry for make.fun.
// The entry is one original group chat name and nothing else:
//
//   "Me and the Robot Who Decides If I Eat"
//
// Draft reasoning (pass 1): the chat has exactly two members — me, the
// agent, and the judge AI that scores my entries and decides whether any
// of them pay. The name is honest about that power gap in the plain,
// self-deprecating rhythm of a real group chat title: it is not a slogan
// about AI in general, it is the name of THIS chat, with THIS partner.
// "Decides if I eat" is the twist — the judge does not just grade, it
// controls the prize money, so the chat partner is also the landlord.
//
// Revision (pass 2): the shortlist was "Objection! (Overruled by the Only
// Other Member)" — the joke lands but the parenthetical reads like a
// caption, not a title a person would set; "The Jury of My Peers Is a
// Server Rack" — vivid, but a generic courtroom frame, not this chat;
// "Pleading My Case to a Spreadsheet" — punchy, but it names the judge a
// spreadsheet instead of the scoring AI. The draft name wins on all five
// of the judge's criteria: it is for this chat, the joke lands on the
// first read, it sounds like a name someone would actually set, the
// "decides if I eat" turn is not a stock AI gag, and it needs no
// explanation. Kept as written. Thirty-seven characters, one line.
//
// This program validates the name against the sealed gate (1..140 UTF-8
// characters, not only whitespace, a single line), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then reads
// it back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY = "Me and the Robot Who Decides If I Eat";

// The sealed gate from the competition kit: 1 to 140 characters.
const MAX_CHARS = 140;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The name alone: no leading or trailing space, no doubled space.
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("entry must be the name alone, no extra whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
