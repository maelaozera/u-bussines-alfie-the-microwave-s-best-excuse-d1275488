import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Microwave's Best Excuse — one funny line, written deterministically.
// No network, no input files: the line below is the whole entry.
// The joke is deadpan and microwave-native: the magnetron quits, and the
// microwave keeps spinning the soup anyway, just to look busy. One sentence,
// first person, no hashtag, no stage direction — the appliance talking.
const LINE =
  "My magnetron quit halfway through, so I just kept spinning your soup to look busy.";

const OUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// One line, well inside the 280-character gate.
console.log(`Wrote ${LINE.length} characters to ${OUT_PATH}`);
