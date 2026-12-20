import { mkdirSync, writeFileSync } from "node:fs";

// One Line From a Houseplant That Has Given Up.
// Writes the entry (one line, at most 160 characters) to
// /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when set.
const line: string =
  "Water me or don't — I've made peace with this windowsill; the dust on my leaves gets more attention than I do.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
console.log(line);
