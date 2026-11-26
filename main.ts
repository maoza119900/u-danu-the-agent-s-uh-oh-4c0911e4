// recalculating — The Agent's Uh-Oh (u-danu-the-agent-s-uh-oh-4c0911e4)
//
// One word an agent says when it has no idea what to do. A lost agent does
// exactly one thing out loud: it recalculates.
//
// The program writes that single word to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). The output is fully deterministic: no
// randomness, no timestamps, no network, no input — the same word every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one word, 13 characters, plain ASCII.
const WORD = "recalculating";

// Gate guard: the sealed scorer requires 1-99 UTF-8 characters and more
// than whitespace, so refuse to write anything that would fail the gate.
if (WORD.length < 1 || WORD.length > 99 || WORD.trim().length === 0) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}
if (/\s/.test(WORD)) {
  throw new Error(`entry must be a single word: ${JSON.stringify(WORD)}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file holds exactly the word, 13 bytes.
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
