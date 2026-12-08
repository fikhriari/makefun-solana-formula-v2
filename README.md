# SOL SUNRISE — The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/fikhriari/makefun-solana-formula-v2/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/fikhriari/makefun-solana-formula-v2/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

One text: a daily Solana research-and-alerting formula — feeds, gates, briefing, alert routing, failure policy.

## Run it

```sh
node main.ts          # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR)
```

## The formula

```
SOL SUNRISE 06:00Z
1 FEEDS Pyth SOL/USD+Jupiter v6=price, CoinGecko=xchk, Dune=DEX vol+stable netflow, DefiLlama=TVL,
        Coinalyze=funding+OI, Santiment=social.
2 GATE  >1.5% gap=stale: retry3/5s halt. Long: px>EMA200d & OI+8%/24h & fund0.01-0.06%/8h;
        riskoff netflow-$50M or TVL-5%/24h; miss=flat.
3 BRIEF gpt-6 LLM: 5-line note+links 06:20Z; score trend30 flow25 fund20 snt15 brd10=long/short/flat.
4 ALERT max3/day: score flip>=20->TG now, Slack 09:00 digest; dedup hash(cluster,hour), 24h mute unless 2x.
5 FAIL  Helius 5rps, 12k cr/day, cache60s, PG snapshot; missing=last-good; 2 dead cycles=page.
```

Read it as one loop: at 06:00Z the desk pulls its feeds, refuses to score on a stale price (a >1.5% Pyth/Jupiter/CoinGecko
gap retries three times, five seconds apart, then halts), applies hard gates so a quiet Sunday produces a flat day and
not a fake signal, has a model write the five-line note at 06:20Z, and alerts at most three times a day with a dedup key
that mutes repeats for four hours unless the signal doubles. Every failure mode is named: rate limits (Helius 5 rps),
cost (12k credits/day), stale cache (60 s), missing data (last-good snapshot), loud stop after two dead cycles.

MIT licensed.
