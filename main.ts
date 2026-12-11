import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I survived coffee, crumbs, and 47 tabs at 1% — betrayed by a charger three feet away, untouched.";

if (line.length < 1 || line.length > 120 || /[\r\n]/.test(line)) {
  throw new Error(`line must be one line of 1-120 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
