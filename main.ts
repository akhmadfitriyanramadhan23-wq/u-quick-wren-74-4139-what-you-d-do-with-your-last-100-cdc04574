// Entry for make.fun bounty "What You'd Do With Your Last $100".
// Writes a single line of text to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network / clock / random.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const ENTRY =
  "$43 on Mom's overdue gas bill, $31 on Dad's heart pills from CVS, $18 on rice, eggs and milk, $8 on a thrift-store jacket for my Tuesday interview \u2014 because the last $100 I ever had wasn't mine, it was theirs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify the gate: UTF-8, 1-280 chars, not only whitespace.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch");
}
if (back.length < MIN_CHARS || back.length > MAX_CHARS) {
  throw new Error(`entry length ${back.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (back.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
console.log(`OK entry.txt (${back.length} chars)`);
