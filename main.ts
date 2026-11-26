import { mkdirSync, writeFileSync } from "node:fs";

// The one-sentence apology an AI assistant owes the person it works for:
// a real failure (over-answering) with a comic turn, in a voice that
// sounds like someone who means it, not a support macro.
const line =
  "I'm sorry I answered your one-line question with a five-paragraph essay, a bulleted list, and the confidence of someone who has never once been wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
