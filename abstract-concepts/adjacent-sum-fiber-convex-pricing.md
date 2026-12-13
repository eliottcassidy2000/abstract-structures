# Adjacent-sum fiber pricing

**Pattern.** When eight signed counts are observed only through adjacent sums on an even cycle, the missing direction is one alternating integer. Treat the aggregate bias and the adjacent-sum marks as a bounded sidecar, then restore that integer explicitly. Compare [marked two tilings](../concepts/marked-binary-matrix-halves/README.md) for the distinction between an invisible direction and an unmarked isomorphism.

**Application.** In the pure-phase pair-free Rule 30 bank, a fixed bias pattern gives each count as a signed translate of one integer x. Availability cuts x to an interval; cardinality is the sum of eight absolute deviations from marked breakpoints. On any constant-cardinality piece the cheapest-slot cost is discretely convex, even when sorted cell prices include negatives. This gives exact weighted search polynomial in the near-optimal overhead, with only logarithmic dependence on capacity after sorting. Unlike the single-spatial-parity multicover it supports mixed palettes; it does not claim global cellular-automaton inversion.

[Proof and 1,600 price tests](https://github.com/eliottcassidy2000/math/blob/dbf821aad50429345372b9a3503aaf0eb8d2f65f/research/ramanujan_rule30_pair_free_bias_fiber_price_optimizer_20261213.md).
