// The Friday Ship Lie-Off — writes one line to /output/entry.txt.
// One line of 140 characters or fewer: the most convincing lie a developer
// tells themselves right before shipping on a Friday. The sealed gate
// accepts UTF-8 text of 1 to 140 characters. The line stacks the three
// classic Friday lies — tiny change, tested locally, easy rollback — into
// the single breath in which they are always told.
const LINE =
  "It's a tiny change, I tested it locally, and if anything breaks we can just roll it back in like two minutes.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);

