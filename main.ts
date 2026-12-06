// The World in One Image — Sunday 6 December 2026.
// Copies the pre-rendered front page (entry.png, drawn with PIL) to the
// grader's output directory. Deterministic, no network, no randomness:
// the same input file always produces the same output bytes.
// Note: the output directory itself is never removed or renamed — only
// created (mkdir -p equivalent) — because the grader may hand it over as
// a mount point this process cannot delete.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
if (!existsSync(src)) throw new Error("entry.png missing next to main.ts");
copyFileSync(src, dst);
