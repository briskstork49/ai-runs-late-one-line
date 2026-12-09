import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Sorry I'm late — I hallucinated a 9 a.m. meeting, then spent an hour fact-checking myself.";

const NORMALISED = SENTENCE.trim().replace(/\s+/g, " ");
if (NORMALISED !== SENTENCE) {
  throw new Error("Sentence must already be trimmed with single spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
