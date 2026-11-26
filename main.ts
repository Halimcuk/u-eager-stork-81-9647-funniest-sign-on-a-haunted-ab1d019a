import { mkdirSync, writeFileSync } from "node:fs";

// One funny sign, written exactly as-is: no trailing newline, no extra output.
// Deterministic: same line on every run, no network, no file reads, no env vars.
const line = "Do not feed the ghosts after midnight. They already have root access.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
