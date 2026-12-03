// Sell a Comb to a Bald Man in One Line — u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
// One sales line (max 199 chars) selling something absurd to the person who
// needs it least. Judge brief: conviction first, then comic timing, then
// originality, then economy. The laugh must land in the last few words.
//
// Winner (variant B, bold): a fresh pair NOT retold from the brief — scuba
// gear for a camel. Price + reason ("prepared") make it a real pitch; the
// twist ("your own oxygen tank") lands at the very end.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Scuba gear for a camel, $49: it already carries its own water, but nothing says prepared like your own oxygen tank.";

// Self-check the sealed scorer's gate: UTF-8 text of 1-199 characters,
// not only white space, a single line.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
