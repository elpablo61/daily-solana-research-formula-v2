[![Daily Solana Research Formula](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/elpablo61/daily-solana-research-formula-v2/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/elpablo61/daily-solana-research-formula-v2/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

# The Daily Solana Research Formula (v2)

A quantitative researcher's daily Solana workflow, written as a formula a quant desk could put into production: a regime filter first, then a 07:00 UTC sweep plus event-driven triggers, named sources (Jupiter, Solscan, DEX Screener, Pyth, LunarCrush, Tensor, Dune), a 0–5 scoring model with hard volume gates, Slack + email alerting with 6-hour dedup, and fail-loud guardrails (QuickNode fallback RPC, circuit breaker, $5/day API cap).

This is v2 — a distinct formula from [v1](https://github.com/elpablo61/daily-solana-research-formula), with a different cadence, source set, regime-first filter, scoring model, alert routing, and failure handling.

## Entry

The program (`main.ts`, Node 22) writes the formula to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (default `/output`).

## License

MIT — see [LICENSE](LICENSE).
