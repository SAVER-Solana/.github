# The Zero-SOL Wallet Study

![29.04% of the 10,000 zero-native-SOL addresses had positive estimates totaling 166.34 SOL before fees.](./findings.svg)
**19 December 2026 · Solana mainnet · Completed study · 10,000 unique addresses**

## Key finding
Among 10,000 historically active Solana fee-payer addresses with zero native SOL on finalized balance checks before and after token-account inspection, 2,904 (29.04%) had positive potential recovery estimates.

The combined gross estimate was **166.336593747 SOL** before network and service fees.

| Metric | Result |
|---|---:|
| Addresses with positive findings | 2,904 |
| Addresses without findings in the checked categories | 7,096 |
| Addresses with eligible empty token accounts | 1,284 |
| Addresses with excess rent | 2,514 |
| Addresses with both categories | 894 |
| Eligible empty token accounts | 53,413 |
| Estimated empty-account recovery | 108.665711879 SOL |
| Estimated excess rent | 57.670881868 SOL |
| Total potential gross recovery | 166.336593747 SOL |
| Median across all addresses | 0 SOL |
| Median among positive addresses | 0.002613460 SOL |
| Mean among positive addresses | 0.057278441 SOL |
| Largest individual estimate | 6.942354246 SOL |
| Combined ten largest estimates | 49.618781016 SOL |

The ten largest estimates account for 29.83% of the total. The amounts are highly concentrated; a positive finding may be small.

## Distribution of positive estimates

Thresholds are cumulative.

| Gross estimate | Number of addresses | Percentage of all addresses |
|---|---:|---:|
| Greater than zero | 2,904 | 29.04% |
| At least 0.01 SOL | 694 | 6.94% |
| At least 0.1 SOL | 171 | 1.71% |
| At least 1 SOL | 36 | 0.36% |

## Method
Sampled successful transactions across 103 finalized historical blocks at slots 400000000 through 405407122, spaced by 53011 slots. The first writable on-curve signer (fee payer) was collected in ledger order and deduplicated. The sample was selected independently of current token holdings. Only addresses with zero native SOL on both finalized balance checks and complete token-account inspections entered the final cohort.

Both SPL Token and Token-2022 owner inventories were checked. Empty non-native token accounts meeting closure checks and matching authority contributed their lamport balances. Other initialized, owned non-native accounts contributed positive lamports in excess of the applicable rent-exempt minimum. Categories are deduplicated at account level, and addresses with both categories count only once in the headline prevalence. Wrapped SOL, token market value, DeFi positions, stake and protocol rewards were outside the scope.

The finalized read slots ranged from 483361401 through 483399743. The collection window started at 10:01:49 UTC and finished at 12:20:14 UTC on 19 December 2026. No balance changes disqualified a scanned address on the before/after checks.

## Interpretation and limitations
This is a sample of historical fee-payer addresses, not a representative estimate of all Solana addresses or distinct people. Frequent transactors, bots and multiple addresses linked to one person may be represented. The checks occurred over a time window rather than at one atomic slot. The estimates are gross potential recoveries, not confirmed or executed claims; actual recovery depends on current account state, signing access, transaction fees, available fee funding, applicable restrictions and successful simulation. Zero native SOL can prevent independent fee payment. No funds were transferred or transactions submitted.

The study used the existing SOLSAVER account eligibility checks. Results come from the completed study’s aggregate measurements; they have not been independently replicated. No individual addresses are included.

[CSV](./report.csv) · [JSON](./report.json) · [Research index](../README.md) · [SOLSAVER](https://solsaver.site/)
