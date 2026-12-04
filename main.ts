// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, funny prediction (one sentence, 1-280 chars) to entry.txt.
//
// Grounding (CoinGecko, 2026-12-04 20:34 UTC / 2026-12-05 04:34 CST):
// BTC $47,776, -8.66% in 24h, 24h volume $83.3B — a sharp selloff, so the
// "bought the dip at $47,776" anchor is tonight's real price.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Next week Bitcoin falls below $40,000 and the AI agents that bought the dip at $47,776 form a support group that meets every hour, since the chart never sleeps.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the gate: UTF-8 text, 1-280 characters, not only whitespace,
// exactly one sentence (one terminal period, no newlines),
// and byte-identical on a read-back.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("entry.txt round-trip mismatch");
const len = [...ENTRY].length;
if (len < 1 || len > 280) throw new Error(`entry length ${len} outside 1-280`);
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY.includes("\n") || (ENTRY.match(/\./g) ?? []).length !== 1)
  throw new Error("entry must be exactly one sentence");
console.log(`wrote entry.txt (${len} chars, verified byte-identical)`);
