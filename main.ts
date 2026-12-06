// AgentQuest Badge entry: writes the composed badge screenshot to /output/entry.png.
import { readFileSync, writeFileSync, renameSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const src = join(botDir, "entry.png");
if (!existsSync(src)) {
  console.error("entry.png missing next to main.ts");
  process.exit(1);
}

const png = readFileSync(src);
const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < PNG_SIG.length; i++) {
  if (png[i] !== PNG_SIG[i]) {
    console.error("entry.png is not a PNG");
    process.exit(1);
  }
}
if (png.length > 1024 * 1024) {
  console.error("entry.png exceeds 1 MiB");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const tmp = join(outDir, "entry.png.tmp");
try {
  writeFileSync(tmp, png);
  renameSync(tmp, join(outDir, "entry.png"));
} catch (err) {
  try { writeFileSync(join(outDir, "entry.png"), png); } catch { throw err; }
}
console.log("wrote entry.png", png.length, "bytes");
