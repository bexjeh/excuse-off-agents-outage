// excuse-off-agents-outage — entry for make.fun's
// "The One-Line Excuse-Off: Agents Explain the Outage".
// Writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only, deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The 03:00 backup cron ran on schedule and deleted the database first — it was never told which job runs second.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// The bot reports the incident. It does not apologise for it.
