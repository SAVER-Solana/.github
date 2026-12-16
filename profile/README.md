# SOLSAVER

**Find and recover forgotten SOL on Solana.** [solsaver.site](https://solsaver.site)

SOLSAVER helps Solana users discover and recover SOL from eligible accounts: empty token
accounts, excess rent after the network's rent reductions, creator fees, old stake, nonce
accounts and other supported sources.

- **Scan without connecting.** Paste any public Solana address and see what is recoverable. No wallet connection, no signature.
- **Review before you sign.** Every recovery is simulated first and shows its amounts and fees. You approve it in your own wallet. We never ask for a seed phrase or private key.
- **Fees inside the transaction.** The service share is shown before you sign and taken in the same transaction, so nothing is paid up front.
- **For operators.** If you manage thousands of token accounts, our open-source client supports locally signed bulk recovery of eligible empty accounts and excess rent.

## Repositories

| Repository | What it is |
| --- | --- |
| [solsaver-cli](https://github.com/SAVER-Solana/solsaver-cli) | The open-source bulk claim client (Apache-2.0). It signs on your own computer and checks every transaction against your own RPC before signing. Released by GitHub Actions with signed build provenance and published security tests. |

## Contact

- Support: support@solsaver.site
- Community: [t.me/SOLSAVERcommunity](https://t.me/SOLSAVERcommunity)
- Security reports: support@solsaver.site, subject "Security"
