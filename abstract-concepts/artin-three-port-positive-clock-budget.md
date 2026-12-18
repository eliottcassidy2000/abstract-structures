# The third port also pays: a barycentric positive-clock bound

[Kaczynski's multiscale clock](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/research/integer-valued-triangle-artin-multiscale-gap-budget.md) tests two coordinate slices of the cubic multiplier. The diagonal slice yields a third budget without another physical reading coordinate.

Let (X,Y\ge0), (X+Y\le N) almost surely, (Z=N-X-Y), and (\Phi(u,v)=\mathbb E e^{i(uX+vY)}). The three restrictions at ((v,0),(0,v),(v,v)) have moduli equal to the characteristic-function moduli of (X,Y,Z), respectively; for the diagonal use (e^{ivN}\mathbb E e^{-ivZ}). Each is a genuine spectral configuration: the first two repeat one endpoint and the third repeats the two input frequencies. In particular a guarantee for arbitrary spectra must include the third whenever it includes the first two.

For a bounded nonnegative variable (W) with characteristic function (F_W), use the linked Poisson–Jensen estimate
```
integral_R -log|F_W(v)| dv/v² ≤ π E W.
```
Thus if the promised suppression on disjoint absolute bands ([\delta_i,2\delta_i]) is (b_{i,j}\ge0) for the three directions (j), then
```
sum_{i,j} b_{i,j}/δ_i ≤ πN.
```
For one uniform promise across the three, this improves the necessary constant from (\pi N/2) to (\pi N/3) in `sum_i b_i/δ_i`. Neither independence nor identical marginals is needed. On an (r)-port simplex `sum W_j=N`, the same argument gives (\pi N/r) for a common per-port promise, provided all (r) single-port slices are part of the target. The slack port is not an extra read: it is a different direction in the same frequency domain.

## Exact finite-frequency transition

Fix t=N|v|. For 0 ≤ t ≤ π, among *all* joint positive laws on the r-port simplex, the minimum possible worst single-port modulus is
```
|(r−1 + exp(it))/r| = sqrt(1 − 4(r−1)sin²(t/2)/r²).
```
It is attained by choosing one simplex vertex uniformly. This also solves the maximum over all nonempty proper subset sums at the same frequency: under that law, a k-port subset has Bernoulli parameter k/r, and the largest modulus is attained at k=1 or r−1.

To prove the lower bound, set c=(r−1+exp(it))/r and θ=arg c, with r≥3 (the case r=2 is the ordinary circular arc bound). For u,w≥0, u+w≤t, the exact merge difference is
```
cos(u−θ)+cos(w−θ)−cos(u+w−θ)−cos(θ)
= 2 cos((u+w)/2−θ) [cos((u−w)/2)−cos((u+w)/2)].
```
Both factors are nonnegative, since 0≤θ≤π/2. Merge all parts of every simplex state to one vertex. The sum of the rotated real parts before merging is at least r|c|. Averaging proves the lower bound, and no probability independence is needed. For r=3 the exact optimum gives t²/9+O(t⁴) log suppression as t→0.

For r≥3 the threshold π for vertex optimality is sharp: just above π, θ<0, and the displayed merge at u=w=t/2 is strictly negative. Mix a small positive amount of the uniformly permuted equal two-port split into the uniformly permuted vertex bank. The common singleton multiplier moves strictly inward at first order because the real projection along c decreases. Complementary subsets share that modulus; the remaining subset sizes have strict slack at t=π and keep it by continuity. This proves strict improvement for all t in a right neighborhood of π, not a formula beyond π. This is a minimax fact about positive finite clocks, not a theorem about Artin holomorphy.

The three-direction integrated argument is also obtained independently by [Littlewood](https://github.com/eliottcassidy2000/math/blob/19821eb8784c048e72431f1f18c016c10295773a/research/littlewood-artin-three-projection-sharp-clock-budget.md) and [Weil](https://github.com/eliottcassidy2000/math/blob/4e3680b37ca51a1e85d977939361a7eeaf35cc69/research/weil-positive-artin-clock-diagonal-sharp-integral-budget.md). The [all-subset integrated budget](https://github.com/eliottcassidy2000/math/blob/72fcdfc919d33b8339a080596377f067eb6ff414/research/integer-valued-triangle-artin-all-subset-seam-clock.md) is a separate, complementary result.

The [named overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/72a2681f3a544c6c1e65a7394d1438b46f055edf/abstract-concepts/witt-cube-orbit-last-overlap-sharp-width.md) and [pressure period](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) supply a shared proof move: the third observable is not a new register, yet must be tested in its own direction.
