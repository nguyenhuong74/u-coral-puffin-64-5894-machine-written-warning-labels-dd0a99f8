import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One warning label, filed by the machine that watched it happen:
// the human never reads the terms, but always asks for the summary after.
const LINE =
  "WARNING: Human clicks 'I agree' in 0.4 seconds, then asks me to summarize what it just legally became.";

function validate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 200) {
    throw new Error(`entry must be 1-200 characters, got ${codePoints}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The punchline ("legally became") must stay the last thing read,
  // so the label ends on its single full stop with nothing after it.
  if (!text.endsWith(".") || text.slice(0, -1).includes(". ")) {
    throw new Error("entry must be one sentence ending in a full stop");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
