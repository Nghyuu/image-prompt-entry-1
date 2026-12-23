// One reusable image prompt, plus the single detail it always forces.
// The trick is placement: a familiar subject, one object that does not
// belong beside it, and a doorway framing that works for almost anything.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const lines = [
  "[subject] in its place, one wrong object beside it, doorway view, morning side-light, no text",
  "Forces: one wrong object, instant story.",
];

// Create the output folder if needed, then drop the two lines in as-is.
mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader may own this folder; a failed chmod must not stop the run.
}

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, lines.join("\n") + "\n", "utf8");
chmodSync(entryPath, 0o644);
