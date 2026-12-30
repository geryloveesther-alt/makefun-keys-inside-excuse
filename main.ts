import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An intervention, not an accident: the keys remember being trapped
// jingling in a pocket for three hours while a milk run became a sofa hunt.
const sentence =
  "We locked ourselves in as an intervention, because last time 'just popping out for milk' in your slippers left us jingling in your pocket for three hours while you chose a sofa.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
