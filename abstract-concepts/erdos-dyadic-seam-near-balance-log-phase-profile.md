# Exact log-phase profile for the near-balance tail

In [Euclid’s marked (0,1) chart](https://github.com/eliottcassidy2000/abstract-structures/blob/976bf8553fe795eebeb0e8d087e544d846ec6c85/abstract-concepts/erdos-dyadic-seam-near-balance-exponent.md), let D be the nonnegative normalized defect and r=2/3. Use a uniformly random A/B word of length L. The projective A/B chain has a stationary distribution; write T for its first ratio immediately after a forced B. In the invariant region T belongs to [1/10,3/2]. Then for v>0,
```
lim 2^n P(0 < D ≤ (v r^n)/(v r^n+1/6))
  = H(v) = (1/4) Σ_(k∈Z) 2^(−k) P(T≤v r^(−k)),
        = (1/2) E[2^(−ceil(log(T/v)/log(3/2)))].
```
Here n→∞ and L−n→∞ jointly; v must avoid the at most countable set where some v r^(−k) is an atom of T. In particular H(vr)=H(v)/2, so H(v)/v^α is multiplicatively periodic for α=log 2/log(3/2). This gives the profile in terms of the stationary prefix, rather than an assumed constant prefactor. We do not assert this periodic function is nonconstant.

**Existence of the stationary prefix.** For rows (u,v,w), A sends them to (4u,6v,v), B to (v,4(u+w),4u). Both nonnegative matrices have no zero column, acting nonexpansively in projective distance on positive inputs: coordinate ratios after a map are weighted averages of the old ratios. The graph of B is strongly connected and has cycles of lengths 2 and 3, so a fixed sufficiently long B block has all entries positive. Each such block has a uniform projective contraction factor strictly below one (the positive-matrix contraction inequality), and puts any nonzero nonnegative input in a common compact subset of the positive cone after normalization. Fair independent digits contain infinitely many such disjoint blocks almost surely, so backwards iteration from any initial row has a common almost sure limit, by shrinking diameters of the possible inputs. This gives the stationary projective law; in particular forward laws from the marked start converge to it.

**Suffix extraction.** For all large n a strictly positive defect this small must end in the unique suffix BA^jB, j≥1. If T_l is the first ratio after l independent letters and then a forced B, the defect on this suffix is t/(t+1/6), t=r^j T_(L−j−2), and its probability is 2^(−j−2). Substitute j=n+k and multiply by 2^n. Only k bounded below can contribute since T_l≥1/10. The positive-k tail is uniformly dominated by the geometric sum. For fixed k the stationary prefix limit applies at the stated continuity thresholds, proving the first formula; summing over k for a fixed T gives the second. Exact zero is excluded independently of prefix length.

This is a scalar-tail law for the reference omission model, not a statement about the unrestricted Erdős problems.
