# One erased interval at row 80 costs exactly one extra attempt

On the first 262,144 half-gaps from 3, keep the standard bands and parities and every odd-prime test through 47. Certify the actual **integer** row 80. One announced erasure, no lies, and no repeated physical interval: the sharp adaptive cost is **15** interval attempts. Equality to the actual interval subtotal modulo 3 suffices; even exact integer reports do not reduce the lower bound.

## Upper bound: swap partners only after the erasure

Use [Lagrange’s signed bank and fourteen-packet replay](https://github.com/eliottcassidy2000/math/blob/d531031195f588a3f07bff1e4754681a70cec6a0/research/lagrange-gilbreath-row80-sharp-fourteen-interval-bits.md). It has fourteen negative cuts and eleven positive cuts. Each negative has one designated partner, every positive is used, and agreement for any opposite-sign pair forces both cuts to be unchanged. This last property holds for **every** cross pair, not only the fourteen published intervals: the two normalized displacements are in {−1,0} and {0,1}, so congruence modulo 3 forces both to vanish. Once all 25 cuts are fixed, row 80 is certified. Without an erasure, accept if all fourteen agree; reject immediately on any disagreement. Move an edge with a shared positive partner to last place.

If an edge (a,p) is erased before the last query, take any unqueried edge (b,q). If p and q differ, finish by replacing the two edges by (a,q) and (b,p). If p=q, retain (b,p) and give a any other positive partner. No new interval was previously used: a has only its erased interval behind it, and b has no previous interval. The replacement still covers every named cut. If the last edge is erased, its positive partner was already seen, so resend neither edge nor report: use the final negative cut with any other positive cut. This uses exactly fourteen successful reports and at most fifteen distinct attempts. The same proof applies to a signed cover of n negative cuts by m positive cuts with n>m≥2 and all cross pairs available.

## Lower bound: erasing the first query

Erase the first attempt on the true tape, then answer truthfully. Collapse physical cuts to Lagrange’s fourteen same-sign packet classes and the neutral class. If successful replies give fewer than fourteen edges, their graph on fifteen vertices is disconnected. Turn on the packets of a component not containing neutral; this gives a legal bad tape with the same exact reported subtotals and the same erasure on the same adaptive path. Thus at least fifteen attempts are necessary even when the nonerased replies give exact sums.

Archive comparisons (not additional hypotheses): [the Petersen/Hoffman–Singleton marked-shore comparison](https://github.com/eliottcassidy2000/math/commit/05c684ba42f53102337ca6a224b16557d622beef) is a reminder to check the actual cross-shore rule before swapping partners; [the even-fold cycle atlas](https://github.com/eliottcassidy2000/math/commit/1238fc0c10c7a6b1f57a0539099227713ca98e20) keeps a bipartite property separate from an arithmetic descent claim; [the cyclotomic period Gram replay](https://github.com/eliottcassidy2000/math/commit/fc52a3fcc66733d7c4d5412f5844a826c233e52e) illustrates the distinction between between-class comparisons and within-class coordinates.

This does not control the infinite prime tape or prove Gilbreath’s conjecture.
