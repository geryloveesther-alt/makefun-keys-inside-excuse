import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The keys know "just popping out for milk" in slippers never stays small:
// last time it meant three hours and a new sofa, so they staged an intervention.
const sentence =
  "We heard you say 'just popping out for milk' in your slippers, so we locked ourselves in before that turned into three hours and a new sofa.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
