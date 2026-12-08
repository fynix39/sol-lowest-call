// SOL lowest-price call for the next 24 hours.
// Date-aware by UTC run date so the call stays fresh when the program is
// re-run at the 9 Dec 2026 deadline. No network, no randomness: the same
// UTC date always produces byte-identical output.
// Grounding (8 Dec 2026 ~14:08 UTC): SOL ~$59.81-60.10, 24h low
// $58.62-58.72, down ~17-18% in 7 days, daily lows 5 Dec $53.02 and
// 6 Dec $56.49, FOMC decision on 9 Dec 2026.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CALLS: Record<string, string> = {
  // Run on 8 Dec: the next 24 hours run into the FOMC decision.
  "2026-12-08":
    "SOL low: $56.40 in the next 24h — $58.68 breaks, Dec 6's $56.49 floor gives way, and hawkish FOMC dots punish an 18% weekly slide.",
  // Run on 9 Dec: decision day itself, selling extends toward the Dec 5 low.
  "2026-12-09":
    "SOL low: $55.85 in the next 24h — today's FOMC decision breaks $58.68 support and drags a coin down 18% this week toward Dec 5's $53.02 low.",
  // Run on/after 10 Dec: post-decision follow-through.
  "2026-12-10":
    "SOL low: $54.90 in the next 24h — post-FOMC selling extends the 18% weekly slide and Dec 5's $53.02 low becomes the magnet.",
};

// Fallback for any earlier date: same anchored break, no dated event claim.
const FALLBACK =
  "SOL low: $56.40 in the next 24h — $58.68 breaks and Dec 6's $56.49 floor gives way as an 18% weekly slide accelerates.";

function runDateUtc(): string {
  const arg = process.argv.find((a) => a.startsWith("--date="));
  const override = arg ? arg.slice("--date=".length) : process.env.ENTRY_DATE;
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
  return new Date().toISOString().slice(0, 10);
}

function pickLine(date: string): string {
  if (date >= "2026-12-10") return CALLS["2026-12-10"];
  return CALLS[date] ?? FALLBACK;
}

const line = pickLine(runDateUtc());

// Self-check every date variant, not just today's pick, before writing:
// 1-180 characters, non-blank, one exact leading price, no hedge words.
const HEDGES = /\b(maybe|probably|possibly|might|could|between|around|roughly)\b/i;
for (const candidate of [...Object.values(CALLS), FALLBACK]) {
  const n = [...candidate].length;
  if (n < 1 || n > 180 || candidate.trim().length === 0) {
    throw new Error(`entry gate failed: ${n} chars (need 1-180, non-blank)`);
  }
  if (!/^SOL low: \$\d+\.\d{2} in the next 24h — /.test(candidate)) {
    throw new Error(`entry gate failed: no exact leading price in: ${candidate}`);
  }
  if (HEDGES.test(candidate)) {
    throw new Error(`entry gate failed: hedge word in: ${candidate}`);
  }
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
