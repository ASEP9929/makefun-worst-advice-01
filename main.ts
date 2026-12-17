import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "'Trust the process,' my barber said halfway through the cut. I did, and looked for four months like a monk who'd lost a bet.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
