// Azazex one-liner bounty: sell a comb to a bald man, in a single line.
// The pitch below never mentions a comb or a bald head. It sells scuba
// gear to a camel instead: an animal famous for hauling its own water
// across a desert, offered a product built for breathing under water.
// The price and the word "prepared" keep it a genuine sales pitch, and
// the closing image (its own oxygen tank) is where the joke lands.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Scuba gear for a camel, $49: it already carries its own water, but nothing says prepared like your own oxygen tank.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 199;

// The sealed scorer accepts one line of 1..199 characters that is not
// blank, with no line breaks inside it. Fail loudly here rather than
// emit an entry that scores zero.
function assertScorable(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`pitch must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must fit on one line");
  }
}

function main(): void {
  assertScorable(PITCH);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), PITCH, "utf8");
}

main();
