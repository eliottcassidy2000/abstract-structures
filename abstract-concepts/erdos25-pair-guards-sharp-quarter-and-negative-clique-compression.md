# Quarter-weight pair guards and negative-clique compression

ID: `erdos25.pair-guards.sharp-quarter`. **Proved finite fractional price.**

For triples in a reciprocal-prime packet, pair guards cost exactly e₂(w)/3 whenever no single prime has more than one quarter of the total weight. The cap is sharp: a four-point packet of near-equal but distinct weights cannot satisfy the opposite-edge marginal identities of a weighted triangle decomposition.

**Reusable move.** Test product weights against every dual edge array whose sum on each K_k is nonnegative. Minimize the test on a capped simplex. A pair of interior weights with nonnegative edge price can be pushed to a boundary without increasing the test. Thus at a minimum with fewest interior weights they form a negative clique of order at most k−1. For k=3 and cap 1/4 only equal four-point weights and a five-point profile with three saturated coordinates remain; the latter has a direct nonnegative triangle decomposition. For larger k the same move reduces the candidate family but does not solve the residual configurations.

This complements the [integral Turán guard threshold](erdos25-growing-packets-integral-turan-threshold.md): the cap concerns exact fractional saturation, not the integral cost or the activated logarithmic density.

[Proof and exact marginal checks](https://github.com/eliottcassidy2000/math/commit/f19ac8ed939d1b4dad7e04359e84b78eaf997766)
