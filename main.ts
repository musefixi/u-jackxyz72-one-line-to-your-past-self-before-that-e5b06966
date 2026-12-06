import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "It's 3 a.m. — that coin you're about to buy with your rent money is down 87% by breakfast. Close the app and go to bed.";

// Anchor: resolve relative output dirs against this script's directory,
// never against the process working directory.
const here = dirname(fileURLToPath(import.meta.url));
const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outDir = isAbsolute(rawOutDir) ? rawOutDir : resolve(here, rawOutDir);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
process.stdout.write(line, "utf8");
