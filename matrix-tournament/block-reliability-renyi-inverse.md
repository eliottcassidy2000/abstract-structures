# Reliability curves recover unordered marked block areas

**Domain.** Standard locally disjoint masked matrix-multiplication blocks on an equilateral three-site placement. Keep the squared norm m and common inner width j; ignore label registration. The rate model is the stated local two-error spectral value, not a matching wire upper bound.

**Inverse.** The infimum formula is R(η)=inf_(λ≥0)[2λη+log₂(m)+(1/2)H_q(p)] with q=(1+λ)/(3/2+λ). Taking the reverse conjugate recovers the Rényi entropies on [2/3,1]. Those determine the finite unordered probability multiset exactly; scaling by m/j gives the unordered block areas. No individual block aspect ratio or registration is recovered, and finite noisy samples are not covered.

**What is lost without the norm.** Different global mass scales can compensate by replicating and uniformly rescaling each probability value; the proof classifies this ambiguity and gives a four-block versus single-block example. An equality of one rate, or all three cut ranks, is much weaker than equality of the complete curve.

**Comparison.** Moment-matched positive widths ordered by product have ordered curves at every precision. More generally, dominance of the width polynomial on the positive half-line suffices under equal cardinality, sum and square sum. Other equal-cut pairs can cross; the ordering conditions are essential.

[Proof and exact inverse](https://github.com/eliottcassidy2000/math/blob/c372676a6888dd9e69b2822595041d59dbd1f442/research/marked_matrix_reliability_curve_renyi_inverse_20261213.md)
