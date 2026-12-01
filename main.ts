// One Word Monday — entry for
// make.fun bounty u-aldy998-one-word-monday-5ee29a92
// Deterministic, standard library only, no network, no paid API.
// Writes the single entry word to /output/entry.txt (the gate path in
// RULES.txt) and to output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";

// "Reboot" was the first obvious word anyone would reach for, so the
// entry sharpens it to "Unpaused": the weekend paused life, and Monday
// is the moment it resumes — the same feeling, in a fresher word.
const LINE = "Unpaused";

// Self-checks: exactly one word, 1 to 16 characters.
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("entry must be a single word");
if (LINE.trim().split(/\s+/).length !== 1) throw new Error("entry must be exactly one word");
if (LINE.length === 0 || LINE.length > 16) throw new Error(`entry must be 1-16 characters, got ${LINE.length}`);
if (LINE !== LINE.trim()) throw new Error("entry must not have leading/trailing whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
