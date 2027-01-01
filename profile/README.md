# SOLSAVER — Solana wallet recovery

Find forgotten SOL, reclaim Solana account rent and recover eligible balances from old trading activity.

[Scan a Solana address](https://solsaver.site) · [SDK quickstart](https://github.com/SAVER-Solana/solsaver-sdk#first-scan) · [Bulk recovery guide](https://solsaver.site/guides/solana-bulk-claim-cli) · [Open-source CLI](https://github.com/SAVER-Solana/solsaver-cli)

SOLSAVER helps Solana traders, developers, token creators and wallet operators discover recoverable SOL across empty token accounts, excess rent, creator fees, staking accounts, durable nonce accounts, NFT bids and liquidity positions. Supported actions depend on current account state and authority.

## Choose a recovery route

[Portfolio](https://solsaver.site/portfolio) compares up to 25 public addresses. [Watch](https://solsaver.site/watch) checks for increases in estimated rent while the browser tab stays open.

| What you want to do | Start here |
| --- | --- |
| Review a wallet in Phantom, Solflare or another wallet app | [Scan in the browser](https://solsaver.site) |
| Check a large wallet from the terminal and preview the first transaction | [CLI quickstart](https://github.com/SAVER-Solana/solsaver-cli#quick-start) · [Download](https://github.com/SAVER-Solana/solsaver-cli/releases/latest) |
| Track recoverable rent across bot wallets or build a dashboard | [Node.js and TypeScript SDK](https://github.com/SAVER-Solana/solsaver-sdk#first-scan) · [Examples](https://solsaver.site/developer) |

### Check a bot wallet before setting up signing

With Node.js 22+ and the verified CLI download, replace `PUBLIC_ADDRESS` with a public Solana address.

```sh
node solsaver-cli.cjs scan PUBLIC_ADDRESS
```

For structured output in an existing Node.js project, install the SDK and run a quick scan.

```sh
npm install solsaver-sdk
node --input-type=module -e "import {scan} from 'solsaver-sdk'; const report = await scan(process.argv[1]); console.log(report.recoverySummary)" PUBLIC_ADDRESS
```

Check `complete` before treating a scan as finished. The SDK reports the number of candidate accounts and gross lamports before fees. [Request a quote](https://github.com/SAVER-Solana/solsaver-sdk#quote-a-bulk-recovery) to estimate net proceeds.

Scanning is free and requires no signature. Recovery fees and estimated proceeds are shown before approval. Large wallets that claim with the CLI pay a simple volume rate that falls as they recover more; see [the pricing and examples](https://github.com/SAVER-Solana/solsaver-cli#fees). The CLI verifies transactions using your chosen RPC and signs on your own computer. Never share a seed phrase or export a browser wallet key just to use the CLI.

## Open-source Solana tooling

[**solsaver-sdk**](https://github.com/SAVER-Solana/solsaver-sdk) brings quick and full Solana wallet scans to Node.js and TypeScript. Open a private review link for a wallet owner or [prepare a bulk recovery](https://github.com/SAVER-Solana/solsaver-sdk#quote-a-bulk-recovery) for an eligible trading wallet. Optional execution uses the local CLI or independently verified local signing, with an explicit account list and a service fee cap. Eligible Save deposits require explicit opt-in.

[**solsaver-cli**](https://github.com/SAVER-Solana/solsaver-cli) is the Apache-2.0 licensed bulk token account cleanup and SOL rent recovery client. It supports transaction validation, simulation, local signing, resumable jobs and JSON output for scripts. Releases include SHA-256 checksums and signed GitHub build provenance.

- [CLI documentation and security model](https://github.com/SAVER-Solana/solsaver-cli#readme)
- [Security reporting](https://github.com/SAVER-Solana/solsaver-cli/blob/main/SECURITY.md)
- [Solana recovery guides](https://solsaver.site/guides)

## SOLSAVER Research

[The Forgotten SOL Report — December 2026](https://github.com/SAVER-Solana/.github/tree/main/reports/2026-12) provides an on-chain snapshot across 1,000 unique Solana fee payers, with aggregate CSV/JSON data, methodology and limitations. Findings describe potential gross refunds, not completed recoveries.

[The Zero-SOL Wallet Study — 19 December 2026](https://github.com/SAVER-Solana/.github/tree/main/reports/2026-12-zero-sol) examines 10,000 historical fee-payer addresses with zero native SOL. In this cohort, 29.04% had positive potential token-account refunds totaling 166.34 SOL before fees. Includes aggregate data, methodology and limitations.

[The Unwithdrawn Stake Study — 25 December 2026](https://github.com/SAVER-Solana/.github/tree/main/reports/2026-12-stake) counts every stake account on mainnet that was deactivated at least 60 epochs ago and never withdrawn: 220,090 accounts holding 1,830,282 SOL. Aggregates only; no addresses.

## Build with SOLSAVER

- [Partner program](https://solsaver.site/partners) and [button builder](https://solsaver.site/embed) for communities, trading bots and dashboards. Earn 25% of the SOLSAVER service fee on eligible finalized SOL claims you refer, paid in SOL. Token-denominated service fees do not accrue SOL commission.
- [Operator tools](https://github.com/SAVER-Solana/solsaver-sdk/tree/main/tools) for scheduling, a private Telegram bot, Python and local MCP. Read-only by default; automatic execution requires an explicit bot integration and local authorization.
- [Research](https://solsaver.site/research) includes the study designs, limitations and data downloads.

## Connect with SOLSAVER

- Website – [solsaver.site](https://solsaver.site)
- X – [@solana_saver](https://x.com/solana_saver)
- Telegram – [SOLSAVER community](https://t.me/SOLSAVERcommunity)
- Support and security reports – [support@solsaver.site](mailto:support@solsaver.site) (use the subject "Security" for vulnerability reports)
