# Count the first nonproduct Pascal shapes at every surviving width

The [first-nonproduct classification](https://github.com/eliottcassidy2000/math/blob/f1c9386729f29d38e25152010abff4dcadebca8d/research/littlewood-gilbreath-pascal-first-nonproduct-minimum-support.md) and [lifetime bound](https://github.com/eliottcassidy2000/math/blob/2a3e78adf8f36909ee4e88125a24d2316c70218b/research/gilbreath-pascal-first-nonproduct-shape-truncation-lifetime.md) can be combined to give an exact count between the start and death of this branch.

Use lower width N=2^r, tier d=2^j with 2≤j<r, and total budget 3d/2+1. Fix upper-prefix width t≥1 and target total output support u=2^(r−j). Write m=ceil(log₂ t), h=r−m. If t≥u there are no nonproduct lower shapes meeting the target. For 1≤t<u the number is
```
binom(h,j−1) [ (h−j+1)(u−t) − binom(h−j+1,2) ].
```
This counts normalized polynomials, over every field. For N=128 and d=8 it gives 1,365 just after attaching one site, 90 at t=8, and three at t=15. The jumps reflect a loss of eligible singleton bits, not a smooth loss of coefficients.

## Proof

Meeting u outputs forces the entire upper value belt to vanish and the lower belt to have exactly u values. Its cancellation requires at least one upper coefficient. Thus any nonproduct lower shape has exactly 3d/2 coefficients by the first-nonproduct threshold, leaving exactly one coefficient above the seam. The upper belt must be minus the restricted lower coefficients by invertibility of subset zeta. Hence all nonconstant lower monomials must have binary address ≥t.

The classification writes the lower polynomial as P_S(1−x_b−x^T), with |S|=j−1, b a singleton outside S, and T a nonempty subset disjoint from S and b. The translated coefficient banks are disjoint. The least nonconstant address in the core P_S is its least singleton, and each translated bank has its shift as its least address. Thus the condition is exactly: all j bits in S∪{b} have individual weight at least t, and the address of T is at least t.

There are h eligible high bits. After choosing S and b, the remaining r−j coordinates contain all m low bits. Exactly t of their u submasks have address less than t, namely 0 through t−1. So there are u−t choices of T, proving in particular the sharp death at t=u. If T is a singleton the two shifts can be exchanged and describe the same polynomial; for each fixed S subtract exactly binom(h−j+1,2). The core is recovered as the intersection of the two maximal monomials. There are no other duplicates. The sole upper coefficient is fixed by the required cancellation, so counting lower shapes counts full vectors as well.

Parallel archive checks: [the plateau endpoint census](https://github.com/eliottcassidy2000/abstract-structures/blob/4c0ae6303f23f42a281e4d012a5dc20c7c03a57c/research/gilbreath-pascal-plateau-endpoint-exact-extremizer-census.md) counts only coordinate products at a different boundary, [the Collatz shared suffix](https://github.com/eliottcassidy2000/abstract-structures/blob/322c31cd9f4e5ab1f9f52ba4a60d734c80f45c25/research/collatz-common-suffix-sharp-post-spill-two-thirds-law.md) distinguishes a local first-hit threshold from a later join, and [the Mondrian width-bank census](https://github.com/eliottcassidy2000/abstract-structures/blob/2f0a3a016113faf1dd0d3ff14baa782daeff3509/research/mondrian-width-bank-complete-census-through-four-panels-two-strips.md) similarly removes duplicates by distinguishing actual width banks from marked constructions. This is only the local marked Pascal code.
