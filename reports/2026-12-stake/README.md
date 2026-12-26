# The Unwithdrawn Stake Study

**25 December 2026 · Solana mainnet · Completed census · epoch 1124**

Read it online: [solsaver.site/research/unwithdrawn-stake](https://solsaver.site/research/unwithdrawn-stake)

## Key finding
At epoch 1124, **220,090 stake accounts** had been deactivated at least 60 epochs earlier and still held their SOL. Together they held **1,830,282 SOL**, controlled by **129,829 withdraw keys**. Stake that has been deactivated earns nothing; it waits until its owner withdraws it.

Most of it sits with a few large holders. Below them, **29,425 keys held between 1 and 1,000 SOL each, 632,714 SOL in total**. In a sample of those keys, about two in three had not signed anything for more than a year.

| Metric | Result |
|---|---:|
| Deactivated stake accounts, 60+ epochs, not withdrawn | 220,090 |
| SOL in them | 1,830,282 |
| Distinct withdraw keys | 129,829 |
| Median per key | 0.042 SOL |
| Keys with at least 1 SOL | 29,588 |
| SOL held by the 10 largest keys | 684,890 |
| SOL held by the 100 largest keys | 1,111,366 |
| SOL held by all other keys | 718,916 |
| Excluded: accounts still under a lockup | 19 (37,561 SOL) |

## By size of holding

| SOL per withdraw key | Keys | SOL |
|---|---:|---:|
| Under 0.01 | 41,460 | 156 |
| 0.01 to 0.1 | 35,055 | 1,184 |
| 0.1 to 1 | 23,726 | 7,526 |
| 1 to 10 | 20,517 | 62,445 |
| 10 to 100 | 7,438 | 211,359 |
| 100 to 1,000 | 1,470 | 358,910 |
| 1,000 and more | 163 | 1,188,702 |

## By time since deactivation

| Deactivated | Accounts | SOL |
|---|---:|---:|
| 60 to 180 epochs ago | 55,366 | 896,580 |
| 180 to 365 epochs ago | 66,270 | 530,055 |
| 365 to 730 epochs ago | 67,970 | 307,868 |
| 730 or more epochs ago | 30,484 | 95,779 |

## How long the keys have been idle (sample)

60 random withdraw keys per band; time since the key's most recent transaction.

| SOL per key | Idle over 180 days | Idle over 1 year | Median idle |
|---|---:|---:|---:|
| 1 to 10 | 83% | 68% | 478 days |
| 10 to 100 | 95% | 68% | 478 days |
| 100 to 1,000 | 67% | 32% | 280 days |

## Method
All stake accounts (200 bytes, initialized and delegated state) were read from the Stake program on mainnet, one deactivation epoch at a time, for every epoch from 0 to 1064. An account appears only if it still exists, so withdrawn accounts are not counted. Accounts whose lockup has not ended were excluded. Holdings are grouped by withdraw authority. Idle time is the age of the newest signature on the withdraw key, from a public RPC, for 180 sampled keys.

## Limits
Deactivated is not the same as forgotten. Large holders such as funds, custodians and exchanges may keep deactivated stake on purpose or withdraw it later, and a withdraw key can be a cold key that is rarely used even when its owner is active. The idle figures come from a small sample. Epoch lengths changed during the period, so epoch counts are not exact days. No address is published.

## Check your own wallet
Any wallet app that shows stake accounts can withdraw deactivated stake for free. [SOLSAVER](https://solsaver.site) scans an address for it together with 40 other sources and shows the exact split before you sign.
