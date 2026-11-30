import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The fridge's worst advice, kept in entry.txt next to this script so the
// program never depends on the working directory it is launched from.
const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8");

// Guard the house gate before writing: 1-280 characters, not only
// whitespace, and a single line, so a bad edit fails loudly here instead
// of silently shipping an entry the scorer refuses.
const chars = [...line].length;
if (line.trim().length === 0 || chars < 1 || chars > 280 || line.includes("\n")) {
  throw new Error(`entry.txt fails the gate: ${chars} characters`);
}

// The grader's output directory wins; the bot directory is only a fallback.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
