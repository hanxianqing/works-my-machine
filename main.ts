import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// It Works on My Machine: One Line Excuse: at most 200 characters.
// The confession names the exact difference (FEATURE_X=banana, set at
// 2:47 a.m., told to no one), the exact witness (Priya, the client), and
// the double click that exposed it live.
const LINE =
  "It works on my machine because prod lacks FEATURE_X=banana, the env var I set at 2:47 a.m. and told no one; Priya found it live, in front of the client, by clicking Pay twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1-200 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
