import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryText =
  "I don't actually know the answer, I just format my hallucination with enough confidence to make you doubt yourself.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function validateEntryText(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry text must not be empty");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry text length ${text.length} outside 1-200 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry text must not contain newlines");
  }
}

try {
  validateEntryText(entryText);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entryText, { encoding: "utf8" });
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  process.stderr.write(`failed to write entry: ${message}\n`);
  process.exit(1);
}
