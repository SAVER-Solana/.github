![The Forgotten SOL Report. Each dot represents one planned address. Four groups of 250 form the 1,000-address sample.](./sample.svg)

# The Forgotten SOL Report

**SOLSAVER Research · Monthly on-chain snapshots**

## Published editions

- [The Unwithdrawn Stake Study — census of deactivated stake never withdrawn](./2026-12-stake/README.md) — 25 December 2026
- [The Zero-SOL Wallet Study — 10,000-address snapshot, results and data](./2026-12-zero-sol/README.md) — 19 December 2026
- [December 2026 — 1,000-address snapshot, results and data](./2026-12/README.md) — 18 December 2026

## Original study design · 18 December 2026

A wallet can show zero tokens and still have SOL in the account that held them. [Solana's token documentation](https://solana.com/docs/tokens/basics/close-account) explains how closing an eligible account returns its lamports to a destination account.

**How often do we find this, and how much SOL is involved?** The original method was published before the first measurement. The dots above show the planned sample; measured results are in the edition linked above.

## What counts

Imagine an address with two token accounts. The first is empty and the address has permission to close it. The second still holds tokens. We count the first account's SOL as a possible refund. For the second, we count only eligible SOL above the required rent minimum. Each account can contribute once.

We check both SPL Token and Token-2022. We exclude wrapped SOL and skip accounts that fail the relevant checks. The estimates are gross, before fees. A fresh transaction check is needed to establish what can actually be recovered. The study never requests a signature or moves funds.

## How we select addresses

| Program | Planned unique fee payers |
| --- | ---: |
| Pump.fun | 250 |
| Raydium CPMM | 250 |
| Jupiter v6 | 250 |
| PumpSwap | 250 |
| **Total** | **1,000** |

1. Start with recent finalized transactions for each program. Within each page of up to 1,000 signatures, sort successful records by a hash of the edition month and signature.
2. Verify that the transaction invoked the program directly or through another program. Select the signing fee payer and check the address and account type.
3. Count each address once. If an address qualifies in several groups, the first group in table order takes priority.
4. Require complete token inventories and rent checks before releasing an edition. Report the transaction window and account observation times separately.

## How to read the results

The headline measure will be **the share of sampled addresses with a positive estimate**. The median includes addresses with zero findings. That makes it easier to see whether a large total comes from just a few addresses. We will also count addresses with zero native SOL and a positive estimate in token accounts.

This is a snapshot of recent program activity. Frequent traders are more likely to appear. Bots and fee sponsors can appear too. A fee payer may represent several people, and one person may control many addresses. These figures cannot estimate the total SOL left across Solana or prove that anyone forgot an account.

Completed editions will include a readable summary, CSV and JSON. We publish aggregate figures only.

[Solana token account reference](https://solana.com/docs/tokens/basics/close-account) · [SOLSAVER](https://solsaver.site/)

## Check the December numbers

Run `node scripts/verify-reports.mjs` from the repository root. The [offline checks](../scripts/verify-reports.mjs) compare CSV and JSON values, sum protocol groups in integer lamports and account for overlapping findings in the Zero-SOL study. This checks internal consistency only. It does not repeat historical blockchain reads or establish how much SOL anyone claimed.
