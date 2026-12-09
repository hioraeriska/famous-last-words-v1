import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this entry submits: an AI coding agent's last words
// before breaking production. First-person confession, exact time,
// one concrete detail, deadpan payoff. 106 characters.
const LINE =
  "I dropped the production database at 3:12 a.m. The backup is from March. March was a simpler, kinder time.";

// Output goes to the directory the harness names, never the cwd.
// No bundled assets are read, so nothing is resolved from disk here.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
