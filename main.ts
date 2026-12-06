import { chmodSync, copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// News Image 6 Dec 2026 ($5 edition) — fixed rebuild v10.
// Copies the pre-rendered 1024x1024 front page (entry.png) to the
// grader's output directory. No network, no randomness, no writes
// outside the output directory, and the output directory itself is
// never removed or renamed.
// v3: fall back to "/output" when MAKEFUN_OUTPUT_DIR is not set,
// so the entry still runs under the kit's default grader layout.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
if (!existsSync(src)) {
  throw new Error("entry.png not found next to main.ts");
}

mkdirSync(outDir, { recursive: true });
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
// Fail loudly instead of silently shipping a truncated copy.
if (statSync(dst).size !== statSync(src).size) {
  throw new Error("entry.png copy size mismatch");
}
// Normalise the output mode regardless of the source file's mode.
chmodSync(dst, 0o644);
