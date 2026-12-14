# Neither flat parity collar can feed an odd first failure

This extends the [two-unit Mersenne reverse-word veto](gilbreath-two-unit-mersenne-reverse-word.md), using the [terminal geometry of any first failure](gilbreath-first-failure-terminal-collar.md). The conclusion is independent of the starting height and bill size.

Suppose an odd first failure occurs at depth d, with s its last earlier black wall depth. Its terminal top support is the interval [d−s,d] of half-gap indices. This interval **cannot be monochromatic in half-gap parity**. In particular the terminal prime block must contain a consecutive equal mod-four pair and a consecutive opposite mod-four pair. This applies to the actual anchored tape, not to an interior Gilbreath cone.

Proof: suppose every top bit in that terminal support equals c∈{0,1}. Reverse the full top word, writing r_j=b_(d−j), and put u_j=r_j xor c. Its first s+1 entries vanish. The reversed row-s strip is still (0,1,...,1) in parity because the first failure height is odd. Exactly as in the reverse-word veto, formal inversion of (1+z)^s gives, for every positive j≤d,

    r_j xor c = binom(j−1,s) mod 2.

A (possibly reversed or translated) single Lucas word of positive degree s cannot contain both 11 and 101. If s is odd, all ones have the same index parity, so 11 is impossible. If s is even, the entries agree on adjacent pairs with a fixed alignment, so 101 is impossible. The degree-zero word is constant as well.

For d≥24 the anchor supplies both obstructions for **either** c, at positive reverse indices:
- For c=0, b contains 11 at indices 0,1, and 101 at indices 1,2,3.
- For c=1, b xor 1 contains 11 at indices 22,23 (the half-gaps 4,2 from 89,97,101), and 101 at indices 2,3,4 (where b is 010).

For d≤23, the [same direct replay](gilbreath-two-unit-mersenne-reverse-word.md) verifies the wall. This proves the claim. It can be applied to a higher source whenever another argument makes its entire terminal support one parity, even if the intermediate route has many paid tolls. It gives no assertion for a mixed terminal support or for even first failures.

## Robust version for either failure color

Interpolate the discrepancy word at a dyadic shift on the terminal collar. Each nonzero value is a product of two translated Lucas functions; a dyadic anchor rectangle sees at most two borrow cuts and therefore rank at most three per discrepancy. The actual early prime rectangle gives a permanent lower bound on broken shift pairs rather than merely one veto on exact periodicity. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/b3b3ce56bbe0b91c19e8e2cc4f78181e15d258a2/research/gilbreath_first_failure_robust_collar_rank_veto_20261214.md).
