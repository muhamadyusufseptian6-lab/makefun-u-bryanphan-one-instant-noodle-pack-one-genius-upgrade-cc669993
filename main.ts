import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Instant Noodle Pack, One Genius Upgrade — entry program.
// Writes the single best upgrade line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: constant text, no randomness, no network, stdlib only.

const ENTRY =
  "Brown 20g butter with 2 garlic cloves until it smells like hazelnuts, toss the sizzling butter through the noodles, and the 50-cent pack tastes like a $14 bowl at the ramen bar.";

// Gate guard: the kit accepts only UTF-8 text of 1 to 180 characters,
// not only white space. Fail loudly here instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry text fails the 1-180 character gate (got ${ENTRY.length} characters)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip check: the file must hold exactly the entry text, no extra
// newline or whitespace, so the graded artifact is byte-identical to ENTRY.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch: file differs from ENTRY");
}
