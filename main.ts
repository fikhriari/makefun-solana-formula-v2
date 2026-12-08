import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// SOL SUNRISE — a daily Solana research + alerting formula.
// Part A: what the loop reads and the gates it applies.
const PART_A =
  'SOL SUNRISE 06:00Z\n' +
  '1 FEEDS Pyth SOL/USD+Jupiter v6=price, CoinGecko=xchk, Dune=DEX vol+stable netflow, DefiLlama=TVL, Coinalyze=funding+OI, Santiment=social.\n' +
  '2 GATE >1.5% gap=stale: retry3/5s halt. Long: px>EMA200d & OI+8%/24h & fund0.01-0.06%/8h; riskoff netflow-$50M or TVL-5%/24h; miss=flat.';

// Part B: the briefing, alert routing and the failure policy.
const PART_B =
  '\n3 BRIEF gpt-6 LLM: 5-line note+links 06:20Z; score trend30 flow25 fund20 snt15 brd10=long/short/flat.' +
  '\n4 ALERT max3/day: score flip>=20->TG now, Slack 09:00 digest; dedup hash(cluster,hour), 24h mute unless 2x.' +
  '\n5 FAIL Helius 5rps, 12k cr/day, cache60s, PG snapshot; missing=last-good; 2 dead cycles=page.';

const text = PART_A + PART_B;

// The gate is UTF-8 text of 1 to 600 characters, not only white space.
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry length ${text.length} is outside 1..600`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
