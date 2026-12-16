# SOLSAVER

**Find and reclaim forgotten SOL on Solana.** [solsaver.site](https://solsaver.site)

Every Solana wallet that has held a token keeps SOL locked in token accounts as rent, and much
of it is forgotten: empty accounts, excess rent after the network's rent reductions, old stake,
nonce accounts and more. SOLSAVER finds it and gives it back.

- **Read-only scans.** Paste an address and see what can be recovered. No signature, no connection needed.
- **You approve everything.** Each recovery is simulated first and signed in your own wallet. We never ask for a seed phrase or private key.
- **Fees inside the transaction.** The service share is shown before you sign and taken in the same transaction, so you never pay up front.
- **Large wallets.** Bots and market makers with thousands of accounts can claim everything with one command, signed on their own computer.

## Repositories

| Repository | What it is |
| --- | --- |
| [solsaver-cli](https://github.com/SAVER-Solana/solsaver-cli) | The open-source bulk claim client. It signs locally and checks every transaction against your own RPC before it signs. Built and released by GitHub Actions with signed build provenance. |

## Contact

- Support: support@solsaver.site
- Community: [t.me/SOLSAVERcommunity](https://t.me/SOLSAVERcommunity)
- Security reports: support@solsaver.site
