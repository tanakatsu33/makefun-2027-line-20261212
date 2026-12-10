import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Trading prediction followed by the price prediction and closing observation.
const entry =
  "In 2027 AI agents will place more Bitcoin trades than humans on major exchanges, " +
  "yet Bitcoin will end the year within 20% of its January price: the machines inherit the market, not the wisdom.";

// Validate the entry itself, excluding the required output newline.

if (entry.length === 0) throw new Error("Entry must not be empty.");
if (/[\r\n]/u.test(entry)) throw new Error("Entry must be a single line.");
if (entry.length > 200) throw new Error("Entry must not exceed 200 characters.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Append exactly one newline only when writing the file.
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
