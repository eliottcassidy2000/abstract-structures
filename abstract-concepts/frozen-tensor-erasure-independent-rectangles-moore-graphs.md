# Frozen tensor erasure budgets via independent rectangles

**Objects.** Rank-one integral product rows with named directions and prime-local live sets. One simultaneous deletion per factor, or an explicit allowed family of deletion sets in each factor.

**Operation.** Tensor the row, then select a surviving precomputed Bézout witness. Do not confuse selecting from a bank with recomputing coefficients or dropping terms in a single list.

**Invariant.** A witness's omitted projection is independent in each live-set hypergraph. Conversely every independent rectangle of omission patterns can be served by one precomputed integral witness. The joint invariant is the rectangle covering number; for one name per factor of a graph these are colorings of its OR power. The fractional cost tensorizes even when the integral cost does not.

**Diagnostic.** The two Moore graphs C5 and Petersen have one-factor cost 3 and common exponential rate 5/2, but their two-factor costs are 8 and 9 respectively. A 3-rectangle Petersen section requires a non-star triangular projection. This distinguishes a literal cover statistic from a shared small-number analogy.

**Lost information and next test.** This cover sees the live sets, not sizes of individual valuations, or transport between charts. It needs a named common frame. Check a candidate frame by determining its bad-prime live sets; do not infer them from a rank or precision audit alone.

[Proof, exact witnesses and lower bounds](https://github.com/eliottcassidy2000/math/blob/f1e3a3aac7b1e7179c9a36035f17a15c073f9294/research/ramanujan-witt-frozen-tensor-pentagon-petersen.md).
