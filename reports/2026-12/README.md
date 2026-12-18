# The Forgotten SOL Report · 2026-12

![SOLSAVER Research findings](./findings.svg)

**803 of 1,000 sampled addresses (80.3%) had potential token-account refunds.** The total gross on-chain estimate was **1206.931770652 SOL** before fees.

## Findings

| Program | Sample | Positive estimate | Share | Empty-account SOL | Excess SOL | Combined SOL |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Pump.fun | 250 | 189 | 75.6% | 132.760988504 | 6.407658696 | 139.1686472 |
| Raydium CPMM | 250 | 234 | 93.6% | 424.123529159 | 31.858888424 | 455.982417583 |
| Jupiter v6 | 250 | 219 | 87.6% | 559.972646674 | 27.383861601 | 587.356508275 |
| PumpSwap | 250 | 161 | 64.4% | 23.481540578 | 0.942657016 | 24.424197594 |
| All | 1000 | 803 | 80.3% | 1140.338704915 | 66.593065737 | 1206.931770652 |

Median across all sampled addresses: 0.004926868 SOL. Mean: 1.206931771 SOL. Largest: 183.358535309 SOL.

- 743,260 candidate empty token accounts.
- 70 addresses with estimates exceeding 1 SOL.
- 24 addresses with estimates exceeding 10 SOL.
- 6 addresses with zero native SOL and a positive estimate.

The mean is much higher than the median: a small number of large findings drive the aggregate. The total is not a prediction of what a particular address could recover.

## Method and limits

Transaction window: 2026-12-18 12:34 UTC – 2026-12-18 14:45 UTC. Account collection: 2026-12-18 12:34 UTC – 2026-12-18 14:50 UTC.

SOLSAVER selected 250 unique fee payers per program from recent successful finalized transactions, ranking signatures within each page by a deterministic hash. Selection used finalized transaction history (pages of up to 250 parsed transactions or up to 1,000 signatures when full history was unavailable). Direct and inner instructions qualified. A fee payer appearing in multiple groups was attributed to the first matching group. Frequent activity increases selection chances. The snapshot may include bots and sponsors and does not represent all Solana wallets or establish user intent. One candidate address was excluded after repeat validation because its token inventory could not be validated; it was replaced with a subsequent eligible candidate. Results are conditional on successfully validated inventories.

The scanner reads current SPL and Token-2022 account state and estimates eligible empty-account balances and excess rent on other eligible accounts. Wrapped SOL and additional recovery categories are outside scope. All figures are gross estimates. Funds were neither signed for nor moved, and actual recoverability requires fresh checks.

[CSV](./report.csv) · [JSON](./report.json) · [Study design](../README.md) · [SOLSAVER](https://solsaver.site/)
