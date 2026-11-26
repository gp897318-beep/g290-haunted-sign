// g290-haunted-sign — Funniest Sign on a Haunted Server Room Door
// Writes the one-line sign to /output/entry.txt and validates it against
// the competition gate (1-120 characters, non-whitespace, single line).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SIGN =
  "NOTICE: The ghost in this server room is not IT support. Please stop submitting tickets to it.";

// Gate constants for this competition (see RULES.txt: 1-120 chars, one line).
const MIN_CHARS = 1;
const MAX_CHARS = 120;
const EXPECTED_CHARS = 94;
const EXPECTED_WORDS = 17;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

interface GateFailure {
  check: string;
  detail: string;
}

function checkGate(text: string): GateFailure[] {
  const failures: GateFailure[] = [];
  if (text.trim().length === 0) {
    failures.push({ check: "non-empty", detail: "entry is empty or only whitespace" });
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    failures.push({
      check: "length",
      detail: `entry is ${text.length} characters, gate is ${MIN_CHARS}-${MAX_CHARS}`,
    });
  }
  if (text.length !== EXPECTED_CHARS) {
    failures.push({
      check: "exact-chars",
      detail: `expected ${EXPECTED_CHARS} characters, got ${text.length}`,
    });
  }
  const words = wordCount(text);
  if (words !== EXPECTED_WORDS) {
    failures.push({
      check: "word-count",
      detail: `expected ${EXPECTED_WORDS} words, got ${words}`,
    });
  }
  if (text !== text.trim()) {
    failures.push({ check: "no-edge-whitespace", detail: "entry has leading or trailing whitespace" });
  }
  if (/\n/.test(text)) {
    failures.push({ check: "single-line", detail: "entry must be a single line" });
  }
  if (/ {2,}/.test(text)) {
    failures.push({ check: "single-spacing", detail: "entry has double spaces" });
  }
  return failures;
}

function validateGate(text: string): void {
  const failures = checkGate(text);
  if (failures.length > 0) {
    const report = failures.map((f) => `${f.check}: ${f.detail}`).join("; ");
    throw new Error(`gate failed (${failures.length}): ${report}`);
  }
}

validateGate(SIGN);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SIGN, "utf8");

// Read back what was written: the entry the judge sees must be byte-identical
// to the validated sign, with no trailing newline added by the write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== SIGN) {
  throw new Error(
    `round-trip mismatch: wrote ${SIGN.length} chars, read back ${written.length}`,
  );
}

console.log(
  `wrote /output/entry.txt (${SIGN.length} chars, ${wordCount(SIGN)} words)`,
);
