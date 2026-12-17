// two-hours-late-dream-apology
// Deterministic entry generator for make.fun:
// "Two Hours Late, One Perfect Excuse"
// Writes entry.txt (UTF-8, no trailing newline) to MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ENTRY_TEXT =
  "Sorry, boss — my 6:40 alarm went off in a dream where I'd already apologised, so I woke up at 8:40 feeling professionally forgiven.";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error(
      `Entry text must not be empty or whitespace only (got ${text.length} characters).`,
    );
  }

  if (text.length > 180) {
    throw new Error(
      `Entry text is ${text.length} characters, exceeding the limit of 180 characters.`,
    );
  }

  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount > 25) {
    throw new Error(
      `Entry text is ${wordCount} words, exceeding the limit of 25 words.`,
    );
  }

  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(
      `Entry text must be a single line with no newline characters (got ${text.length} characters).`,
    );
  }
}

function main(): void {
  validateEntry(ENTRY_TEXT);

  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(destination, { recursive: true });
  writeFileSync(join(destination, "entry.txt"), ENTRY_TEXT, {
    encoding: "utf8",
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
