# Exact cap criterion and clipped curve for an Euler-phase tape bank

[Gauss's critical-window bounds](https://github.com/eliottcassidy2000/math/blob/2c3125ef074e938c56065ecb829b287b92d5d25f/research/gauss-gilbreath-critical-tape-bank-constant-bounds.md) show that evenly spaced phases of a single Euler cycle suffice to recover the unrestricted mixture limit for large enough constant c at K∼cM/L, where M=A^(L+1) and q=exp(−τ/L). With adjustable phase weights there is an exact finite criterion for fitting the late mass under all uniform caps, and an explicit curve also when some caps overflow.

Take a fixed Euler order of all M edges and K marked starting phases, 1≤K≤M. Use L appends from the prescribed common entrance to the tail vertex of each phase, then repeat the Euler circuit. Normalize the late law by dividing by q^L. If the segment starting at phase j has b_j edges and the phase edge has normalized mass H_j, its segment masses are H_j, qH_j, …, q^(b_j−1)H_j. Write S_b=(1−q^b)/(1−q). Consequently 1=Σ_j H_j S_(b_j). The late measure fits under U edgewise if and only if every H_j≤1/(Mq^L).

For arbitrary gaps a necessary condition is Σ_j S_(b_j)≥Mq^L. It is sufficient: take all H_j=H=1/Σ_j S_(b_j), and give tape j mixing weight H(1−q^(b_(j−1)))/(1−q). These weights sum to one and produce the desired phase heights, by the recursion that a phase edge receives q times its predecessor's mass plus (1−q) times the injection at that phase. Since the increments S_(b+1)−S_b=q^b decrease with b, the sum is maximized by balanced gaps (B or B+1, B=floor(M/K)). This proves an exact necessary and sufficient late-cap criterion within the common Euler-order construction, even allowing unequal weights. It says nothing about optimality among arbitrary tapes.

The same balanced bank gives the finite TV upper bound
```
1 − Σ_j Σ_(0≤r<b_j) min(q^L H q^r, 1/M).
```
Indeed adding the nonnegative early mass can only increase overlap with U. At K∼cM/L and β=τ/c, the bound tends to
```
1 − ∫₀¹ min(1, e^(−τ) β exp(−β x)/(1−exp(−β))) dx.
```
This follows from the balanced segment lengths, since M H→β/(1−exp(−β)), and ordinary Riemann sums in r/B. It includes equality of the cap parameter at 1 at the limiting sufficient threshold, and remains a nontrivial upper bound below it. The entrance-cylinder lower bound applies to arbitrary tape banks; the interval between its necessity threshold and this Euler-order sufficient threshold is still open. No prime attainment or proof of Gilbreath is asserted.

## Distinct archive tests
- [Tournament compression prototype](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html): track the actual period-length phase gaps rather than a single coarse packing score. Here the sufficient statistic for the common cycle's cap test is Σ S_b, which distinguishes gaps (2,2) from (1,3).
- [Tournament path-homology eigenspace audit](https://github.com/eliottcassidy2000/math/blob/d56bf4dd065c95600bcd3b56ae378ec63ac9dd2d/05-knowledge/results/verify_t11_betti_s_monad_NOTES.md): the principal eigenspace sees just part of the degree-six contribution. Likewise equal masses across all phases would miss the age coordinate inside a segment; cap-test the phase maximum, not the average.
- [Berggren addresses and Collatz block resets](https://github.com/eliottcassidy2000/math/blob/539b9603dbd3aa89a85394afa4af6fda512d02c8/05-knowledge/results/kuratowski_reframe_20260925.md): a legal eventual block requires a guarded entrance. In this overlap model that guard can be discharged uniformly: appending the chosen vertex's L symbols reaches it exactly, and those L steps are explicitly charged.
