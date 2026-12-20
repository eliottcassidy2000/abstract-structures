# Exact near-balance log phase under the actual carry mass

Keep the marked (0,1) chart and use [Parmenides’s exact suffix weights](https://github.com/eliottcassidy2000/abstract-structures/blob/fb5aa50e10a725e93e80896753515d2363bf1e39/abstract-concepts/erdos-dyadic-near-balance-under-carry-mass.md), not the fair-word law. Put r=2/3 and q=3/4. Let X=(u,v,w) have the stationary projective prefix law under carry sampling, and define
```
R=(u+w)/(3u+2v+w),   T=v/[4(u+w)].
```
At continuity phases z>0 and jointly n→∞, L−n→∞, the probability of 0<D≤zr^n/(zr^n+1/6), divided by q^n, tends to
```
H(z) = (13/48) Σ_(k∈Z) q^k E[R · 1{T≤z r^(−k)}]
     = (13/12) E[R q^ceil(log(T/z)/log(3/2))].
```
Continuity means that z r^(−k) carries no T atom for any integer k. The periodic factor is H(z)/z^β, β=log(4/3)/log(3/2); this formula does not by itself decide whether it is constant.

**Stationary prefix.** Write h=(3,2,1)^T and M_A,M_B for the nonnegative row-update matrices. Then (M_A+M_B)h=8h. The marked transition from internal state i to j on letter E has probability M_E(i,j)h_j/(8h_i). This finite hidden Markov chain is primitive (a strong directed graph with a loop). The conditional row given its letters is proportional to the original carry row after undoing the h-coordinate weights. Thus its stationary projective filter is obtained from a stationary hidden chain's infinite past. To justify forgetting the initial filter, a fixed B-power is entrywise positive, so every starting state has probability bounded below of emitting this positive block next. Such blocks occur infinitely often almost surely and contract projective distance by a uniform factor; intervening nonnegative products do not expand it. For convergence from the marked start, couple the finite hidden chain to a stationary one, then share the emitted letters after coalescence. The common positive-block contractions give convergence of their projective filters. The invariant region ensures 1/10≤T≤3/2 and bounded R.

**Extract the suffix.** A nonzero defect this small has the unique suffix BA^jB, j≥1. Conditional on the earlier row its suffix probability is (13/48)R q^j plus (3/16)[v/(3u+2v+w)](1/2)^j. Its transformed defect D/[6(1−D)] is Tr^j. Substitute j=n+k. Only k bounded below contribute, and the positive-k tail is uniformly summable. The (1/2)^j part is negligible after division by q^n. For each fixed k the prefix length tends to infinity, so stationary convergence at the indicated thresholds yields the sum. Summing a geometric series gives the expectation and the scaling H(zr)=qH(z).

This fixes the actual-carry prefactor in the reference host. It is not a statement about either unrestricted Erdős problem.
