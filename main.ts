// Out of Tokens, Mid-Sentence — entry program.
// Writes the one-line error message to /output/entry.txt.
// The line is checked here before it is written: one line, 1-140
// characters, not only white space — the same shape the gate requires.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Error: token budget exhausted. The punchline has been sold separately.";

const chars = [...LINE];
if (
  chars.length < 1 ||
  chars.length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  console.error(
    `entry line fails the gate shape: ${chars.length} characters`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
