# Actual carry sampling also gives an atomless switch ratio

The [odd-minor test](https://github.com/eliottcassidy2000/abstract-structures/blob/48f22ef610495db7240ddf3165fe62ce5c5aa3c0/abstract-concepts/erdos-omission-reset-scalar-nonatomicity.md) makes every reset branch f_j injective. Under actual carry sampling the branch probabilities depend on the past, so the independent-letter maximum-atom proof does not apply. A backwards two-block test replaces it, giving continuity at every phase for the [actual-carry tail](https://github.com/eliottcassidy2000/abstract-structures/blob/6036b540661ad4c25faedbd4a04167f405418439/abstract-concepts/erdos-carry-mass-near-balance-exact-phase-profile.md).

Use the hidden transition matrices P_E=diag(h)⁻¹ M_E diag(h)/8 for E=A,B, h=(3,2,1)^T. Observe the hidden chain at A emissions. Each successive reset-run label j≥0 has transition Q_j=P_B^j P_A; Σ_j Q_j is stochastic because A eventually occurs almost surely (a fixed positive B-power followed by A has uniformly positive probability). In stationarity at resets let π be the hidden-state row; it is positive since Q_5 is entrywise positive. For any fixed finite run block C with a positive matrix Q_C, its conditional probability immediately before any fixed newer run word V is
```
π Q_C Q_V 1 / (π Q_V 1) ≥ δ_C,
δ_C = min_i (π Q_C)_i / π_i > 0 .
```
The denominator follows by summing over all possible intervening blocks of the specified length in the stationary reset process. No independence of the observed labels is asserted.

Take two blocks of nine reset runs, chronologically C=(5,0,0,0,0,0,0,0,0) and C′=(5,0,0,0,0,0,0,0,1). Both matrices are positive: Q_5 is positive and Q_0,Q_1 have no zero column. Their images of the reset interval [0,1] are disjoint. The last eight repeats in C put the first ratio at most (2/3)^8<1/15; the final one-switch run in C′ puts it at least (2/3)(1/10)=1/15.

Fix a candidate atom x at the current reset. Expose successive nine-run blocks backwards. The already exposed newer blocks are injective scalar maps; thus x, if attainable, determines a unique target ratio immediately before them. At least one of C and C′ is incompatible with that target, and that block has conditional probability at least δ=min(δ_C,δ_C′)>0, independent of the newer word. After k blocks the probability that x is still attainable is at most (1−δ)^k. Therefore every point has zero stationary reset probability.

At an ordinary time, decompose by the last A and the subsequent finite number of switches. On each component the reset law is reweighted by a bounded cylinder probability, then mapped by a nonconstant scalar Möbius branch for the post-switch first ratio. These operations preserve nonatomicity. The weighted CDFs therefore have no exceptional phases. This concerns only the reference omission host.
