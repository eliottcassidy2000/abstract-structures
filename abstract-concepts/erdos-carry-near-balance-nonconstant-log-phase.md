# The actual carry near-balance prefactor oscillates

[Parmenides's carry exponent](https://github.com/eliottcassidy2000/abstract-structures/blob/fb5aa50e10a725e93e80896753515d2363bf1e39/abstract-concepts/erdos-dyadic-near-balance-under-carry-mass.md) asks if it has a constant prefactor. No: the periodized projective law is not uniform. This uses the actual carry weighting, and does not settle the [analogous fair-word question](https://github.com/eliottcassidy2000/abstract-structures/blob/b263e7d52b3fff56f4decd9bb2c76f199d94b8ff/abstract-concepts/erdos-dyadic-seam-near-balance-log-phase-profile.md).

Write r=2/3, q=3/4, b=1/r, β=log(1/q)/log b<1. Use the marked (0,1) prefix and the A/B transfer maps. Let X=(u,v,w) be the stationary projective prefix state before the first switch of the suffix. Put
```
h=3u+2v+w,  T=v/(4(u+w)),   a=(13/48)(u+w)/h.
```
Both T and a are uniformly bounded away from zero and infinity in the invariant chart.

For δ>0 set z=δ/[6(1−δ)], so the test 0<D≤δ is exactly 0<t≤z on the one-switch suffix, with t measured before the final switch. At z=y r^n, as both n and L−n grow, the tail has the subsequential formula (at continuity phases)
```
q^(−n) P_carry(0<D≤δ)
  → (1−q)^(−1) E[a q^ceil(log_b(T/y))].
```
In fact the exact probability of the suffix BA^jB given the earlier row is a q^j + [(3/16)v/h]·(1/2)^j. The threshold in this suffix is T r^j≤y r^n. Put j=n+l and sum the disjoint suffix events. There is a fixed lower bound on l for each fixed y, and the positive tail in l is uniformly geometric. The (1/2)^j term disappears after dividing by q^n. For each fixed l the prefix length tends to infinity and its projective law converges. Summing over l gives the formula.

For completeness, stationarity/convergence here uses the finite hidden chain with destination weighting h: the matrices A,B have (A+B)h=8h. After that weighting, the summed transition is primitive and has a stationary two-sided realization. The observations are the A/B labels on these transitions. A sufficiently large fixed power of B is strictly positive because its graph has cycles of lengths 2 and 3 and is strongly connected. This positive block contracts projective distance uniformly; intervening transfers are nonexpanding. Every hidden state has a uniform positive probability of producing that block, so the number of disjoint positive blocks tends to infinity almost surely. Coupling the finite hidden chain started in the marked mixture to its stationary version, then using the same transitions after they meet, gives convergence of the projective prefix law to the filter based on the stationary infinite past.

**Why the periodic factor cannot be constant.** Divide the limiting expression by y^β and put x=log_b y. It is a circular convolution, up to a constant, of the weighted law of log_b T mod 1 (weight a T^(−β)) with K(s)=q^(ceil(s)−s). The Fourier coefficients of K are all nonzero: off its integer endpoints K(s)=q·exp(−s log q) on (0,1), and the explicit exponential integral has nonzero numerator 1−q for every integer harmonic. Therefore a constant convolution would make that weighted phase law uniform.

But a stationary prefix ending in A^j has probability at least c q^j: the middle coordinate grows exactly by 6^j, and v/h is uniformly bounded below. On this event, w/v=1/6 and u/v≤(3/2)r^j. Hence T=v/[4(u+w)] lies within C r^j of 3/2. The weights a T^(−β) are bounded below. The phase law thus places at least c' q^j in a circular interval of length O(r^j) about log_b(3/2)=0 mod 1. Its mass divided by length tends to infinity as (q/r)^j. Uniform measure is impossible. This proves genuine phase dependence, not just an allowed periodic ansatz.

The result concerns the reference omission-host digit law, not either unrestricted Erdős problem.
[Shannon's concurrent stationary two-term formula](https://github.com/eliottcassidy2000/math/blob/3e50171269748b05b41c742fde80f91185e58735/research/shannon-erdos-carry-near-balance-two-exact-log-phases.md) exposes a second factor. The same argument proves it nonconstant: replace q in the kernel and its associated exponent by 1/2, and a by (3/16)v/h. This new reweighting of the same projective law is also bounded below. The cost of a long A run in that stationary law is still at least c(3/4)^j; it does not become (1/2)^j. Thus the identical phase concentration rules out constancy for both coefficients.
