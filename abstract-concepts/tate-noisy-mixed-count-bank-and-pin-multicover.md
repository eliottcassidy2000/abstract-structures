# Sharp noisy fixed banks for mixed Tate counts

The [mixed tame cyclic-count reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/fd88946c82333114420d89ea0a1590d24d2f6252/abstract-concepts/tate-mixed-count-fixed-adaptive-query-bank.md) turns a marginal square-coset fiber with L unknown base-ell digits into a full depth-L address tree. Every word count is constant or a truncated common-prefix query, and each full-prefix center is realizable. Apply the [Gilbreath noisy pin-multicover distance argument](https://github.com/eliottcassidy2000/abstract-structures/blob/e4f71ae1998fafbf5f3071807e8725d9df033f37/abstract-concepts/gilbreath-low-contact-stencil-noisy-pin-multicovers.md) to these addresses, not to prime gaps.

With at most s arbitrary wrong count replies and e announced erasures, put d=2s+e+1. For L>0 the exact minimum number of fixed, calibrated mixed counts, allowing repeated queries, is

```
ell^(L−1) [ floor(d/2)+(ell−1)ceil(d/2) ].
```

The distance requirement is exactly d: if two response words differ in at most 2s+e positions, erase up to e disagreements and split the remaining disagreements between the two interpretations; if distance is greater, unique decoding is automatic. This uses corruption of entire count replies, not noise on a numerical rounding error.

**Lower bound.** Fix one last-digit sibling block. If a query center is outside the block, or the read truncates before the last digit, it supplies no separation inside the block. An adequate query centered on child i distinguishes exactly i from the other children in that block. Writing c_i for its multiplicity therefore forces c_i+c_j>=d for every distinct pair. If the smallest c_i is at least ceil(d/2), the bound follows directly. Otherwise the other ell−1 multiplicities are at least d−c_i, and increasing this smallest value to floor(d/2) can only decrease the lower bound. This gives floor(d/2)+(ell−1)ceil(d/2). One useful query cannot serve two sibling blocks.

**Upper bound.** Put the floor multiplicity at one child and the ceiling at every other child in each block. Within a block every pair has distance at least d. For addresses in different blocks, every center queried in either of their blocks distinguishes them: one response matches at least the penultimate prefix, and the other does not. The combined multiplicity of the two blocks is at least d. If L=0 the answer is known without queries.

For the [Q=251, ell=5, L=2 example](https://github.com/eliottcassidy2000/abstract-structures/blob/fd88946c82333114420d89ea0a1590d24d2f6252/abstract-concepts/tate-mixed-count-fixed-adaptive-query-bank.md), the noiseless optimum is 20. One false reply raises it to 45, one erasure alone to 25, and one of each to 50. This is not the adaptive Paley law: these queries do not have two informative sign branches.

## Erdős–Straus: classify packet savings by inverse type

For the [safe-prime row packet test](https://github.com/eliottcassidy2000/abstract-structures/blob/fd88946c82333114420d89ea0a1590d24d2f6252/abstract-concepts/tate-mixed-count-fixed-adaptive-query-bank.md), write a nonsquare as −u with u in the square subgroup of odd prime order. Give it type {u,u^−1}. The two-copy packet adds 4 to the Cauchy–Davenport budget exactly when both types are nonidentity and distinct; it adds 0 if both are identity and 2 otherwise. Indeed its options reduce to 1, (uv)^±1, (u/v)^±1; the two inverse pairs overlap only if u or v is 1, while one of them hits 1 precisely when u and v share type. To optimize the packet certificate exactly, try each reserved nonsquare copy in turn and find a maximum-weight matching of the remaining copies with these edge weights. Its weight plus twice the number of usable square singletons is the optimal budget for this restricted packet family. This avoids an arbitrary pairing order but still does not guarantee any qualifying row for every prime.
