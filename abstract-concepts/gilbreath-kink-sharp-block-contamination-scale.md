# The sharp contamination scale for the same-tape price kink

The [three-price statistic](https://github.com/eliottcassidy2000/abstract-structures/blob/8a79c4543ee310421dcba66043ab09cd12cb2baf/abstract-concepts/gilbreath-price-kink-three-point-test.md) cancels affine slab responses. An [odd square wave](https://github.com/eliottcassidy2000/math/blob/54f764ab3eed6fdca911f0304ecd91073d39e1d3/research/gilbreath-periodic-slab-spoofs-same-tape-price-kink.md) nevertheless changes the fair kink when added at fraction of order k^−2. That is the sharp general scale for long contiguous block replacements: even an adversarial replacement cannot do more than its fraction times O(1/k), plus seam cost.

For an inverse price x>0, maximize x times the number of selected residue sites minus mismatches with the alternating half-gap template. Incoming template phase is free, and no mismatch is counted before the first selected site. Denote the unnormalized optimum on a block u by G_u(x) and its second difference at y−δ,y,y+δ by J_u(y,δ). For any block length L and y>δ>0,
```
0 ≤ J_u(y,δ) ≤ δ floor((L−1)/2)/(y−δ).
```
This bound is deterministic and does not use a diffusive limit.

## A universal slope budget

Keeping all L sites, one of the two initial phases has at most floor((L−1)/2) mismatches: the counts in the two phases sum to L−1. If an optimum at x omits d sites, its score is at most (L−d)x. Comparing with the take-all option gives dx≤floor((L−1)/2). Every one-sided slope of the convex piecewise-linear optimum on [y−δ,y+δ] is therefore between L−floor((L−1)/2)/(y−δ) and L. The difference of the adjacent equal-length secants is at most that slope range, giving the bound. The odd square wave reaches it asymptotically per site at y=L_0/2, where L_0 is one run length and the tape repeats the period many times: its normalized three-price statistic is δ/L_0=δ/(2y).

## Reconnect the unchanged sites without assuming the optimizer is local

Let two tapes of length N agree except within b disjoint contiguous blocks of total length M. Split both at those block boundaries. A block optimum can be appended to an existing selection by skipping at most one selected site to align the required parity. The first gap into that block may cost one extra mismatch. Thus the whole optimum differs from the sum of separate optima by at most 2b(x+1) and never exceeds the sum. The three-price difference on each tape differs from the sum of block contrasts by at most 8b(y+δ+1). The unchanged blocks cancel between the two tapes. Both contrasts on any changed block lie in the same interval from zero to its slope budget, so their difference costs the budget once, not twice. Dividing by N gives
```
|J_whole,new/N − J_whole,old/N|
 ≤ δ M/[2N(y−δ)] + 16b(y+δ+1)/N.
```
At y=k+1/2 and fixed δ, the fair kink is of order k^−3 per site. Consequently arbitrary changes on a union of intervals cannot alter its leading coefficient if M/N=o(k^−2) and b/N=o(k^−4). A single long square-wave replacement shows the fraction threshold cannot be relaxed to O(k^−2). This is sharp in the fraction, not a claim of optimal seam dependence.

The two quantities to test on actual primes are now different: how much tape lies in exceptional blocks, and how many pieces those blocks make. The proof neither supplies such a prime decomposition nor controls the integer Gilbreath apex.
