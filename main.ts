// Best AI Agent Excuse One-Liner — make.fun entry.
//
// This program writes a single line to entry.txt in the output
// directory: the excuse an AI agent gives its user after fumbling
// a task. The mechanism is the token budget — the agent burned
// 38,000 tokens planning a report, ran out mid-sentence, and the
// twist is that the apology is the only finished deliverable it
// managed to ship. The sealed gate requires entry.txt to be UTF-8
// text of 1-140 characters and not only whitespace, so the program
// reads the file back after writing and checks itself first.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The excuse itself, written exactly as shipped (no trailing
// newline): 129 characters, with an em dash after "Nora" and a
// comma in "38,000" — both verified byte-exact against the final
// text before submission.
const LINE =
  "Sorry, Nora — I spent 38,000 tokens planning your report, ran out mid-sentence, and shipped the only finished part: this apology.";

// Resolve the output directory: MAKEFUN_OUTPUT_DIR when set and
// non-empty, otherwise /output. A relative value is resolved
// against the current working directory.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });

  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");

  // Self-check: read the file back and verify it before success.
  const written = readFileSync(file, "utf8");
  if (written !== LINE) {
    throw new Error(
      `entry.txt mismatch: wrote ${written.length} chars, expected the exact ${LINE.length}-char line`,
    );
  }
  if (written.length < 1 || written.length > 140) {
    throw new Error(
      `entry.txt length ${written.length} is outside the gate's 1-140 character range`,
    );
  }
  if (written.trim().length === 0) {
    throw new Error("entry.txt is blank: the gate rejects whitespace-only text");
  }
}

main();
