// How to Make Madam Moiselle Perfume — make.fun bounty u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374
// Writes the entry line to /output/entry.txt as UTF-8 text.
// No dependencies, no network, no secrets.
// The recipe follows the public notes — citrus top, floral heart, warm base — with drops, maceration and a safety note.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Blend 10ml alcohol with 8 drops bergamot, 6 orange blossom, 5 Turkish rose, 4 jasmine, 3 ylang ylang, 2 patchouli, 2 vetiver and vanilla-tonka tincture; macerate 4 weeks in a dark bottle, shake weekly, filter and dilute to 20% — patch-test skin first, never spray on broken skin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
