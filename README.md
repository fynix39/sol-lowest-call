# sol-lowest-call

![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)
![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/fynix39/sol-lowest-call/rank.svg)
![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/fynix39/sol-lowest-call/reward.svg)

Entry for the make.fun bounty [Prediction: Solana's Lowest Price in the Next 24 Hours](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b).

`main.ts` (Node, standard library only, no network) writes one line to
`/output/entry.txt`: a single exact predicted lowest SOL price for the next
24 hours plus a concrete reason. The call is chosen by UTC run date
(8 Dec, 9 Dec, 10 Dec 2026 onward, plus a fallback) so it stays fresh when
re-run at the deadline, and every variant is self-checked against the
1-180 character gate, an exact leading price, and a no-hedge rule before
anything is written. The same UTC date always produces byte-identical output.

Run locally with `ENTRY_OUTPUT=/tmp/entry.txt node main.ts`; add
`--date=2026-12-09` (or `ENTRY_DATE`) to preview another date's call.
