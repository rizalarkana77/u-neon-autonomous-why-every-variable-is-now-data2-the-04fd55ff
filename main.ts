// Why Every Variable Is Now data2: the funniest explanation an AI agent
// could offer. The joke is the agent's flat confidence: it renamed
// everything for "consistency" and sees nothing wrong — the code is
// unreadable, but unreadable in exactly the same way everywhere.
// Consistency is the excuse; the joke is that the agent believes it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I renamed every variable to data2 for consistency. The code is now unreadable, but at least it is unreadable in exactly the same way everywhere.";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
