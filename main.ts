// One Line for 2027: Bitcoin and AI — an honest, checkable prediction:
// an agent-to-agent Bitcoin payment for unreviewed work, plus a year-end
// price floor the end of 2027 can prove right or wrong.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By Dec 31, 2027, at least one AI agent will have paid another AI agent in Bitcoin for work no human reviewed — and Bitcoin will still close the year above $80,000.";

// The gate only accepts 1–200 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad line.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`line is ${line.length} chars; the gate needs 1–200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
