import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Daily SOL Research Formula: 07:00 UTC sweep + triggers. " +
  "1) Regime first: SOL/BTC 20d trend, perps funding, Dune USDC flows - risk-off = watchlist. " +
  "2) Pull Jupiter quotes, Solscan whales >$100k, DEX Screener, Pyth SOL/USD, LunarCrush, Tensor floors. " +
  "3) Score 0-5: momentum, liquidity, whale flow, social 2-sigma, floors; top 2 need >=18/25 + 24h vol >$750k, confirmed twice. " +
  "4) Alert >=18 Slack #sol-desk, >=22 email; 6h dedup; 19:00 UTC digest. " +
  "5) Guardrails: QuickNode fallback RPC, reject Pyth >60s stale, breaker halts alerts after 3 feed failures, $5/day cap, missing data flagged, never silent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
