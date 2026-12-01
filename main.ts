// Sincerely Not Sorry: A Housecat's One-Line Apology
// One sentence, zero regret: the cat explains the spill on its own terms.
import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "I am sorry, and by sorry I mean your coffee was parked on the warmest keys of my keyboard, so I nudged it off with my nose, as is my right.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, APOLOGY, "utf8");
