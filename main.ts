import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for a sharper polite sting: "evidence" makes the two drops sound
// like a crime scene, the colon lands the joke in one read, and the sweet
// closing "How generous." twists the knife without breaking manners.
const line =
  "Thank you for leaving two drops: just enough evidence that coffee existed, and just little enough to make brewing the next pot my job. How generous.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(line.length);
