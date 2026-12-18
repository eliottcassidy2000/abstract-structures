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

## Exact single-frequency edge of the bound

There is a different sharp finite statement about the (r) single-port slices, not about a whole band. Fix (t=N|v|\le\pi/2). Among all joint positive laws on the simplex, the minimum possible worst single-port modulus is
```
|(r−1 + exp(it))/r| = sqrt(1 − 4(r−1)sin²(t/2)/r²).
```
It is attained by choosing one of the (r) simplex vertices uniformly. To prove the lower bound, set `c=(r−1+exp(it))/r` and `θ=arg c`. The function `g(s)=cos(s−θ)` is concave on ([0,t]) as (0\le\theta\le t\le\pi/2). Apply the chord bound to `g(|v|W_j)`, sum over ports, and use `sum W_j=N`: the average rotated real part of the port multipliers is at least `((r−1)g(0)+g(t))/r=|c|`. The largest modulus is at least that average. For (r=3) the small-gap log suppression is exactly (t²/9+O(t^4)) at the optimum. This is a minimax fact about positive finite clocks, not a theorem about Artin holomorphy.

The [named overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/72a2681f3a544c6c1e65a7394d1438b46f055edf/abstract-concepts/witt-cube-orbit-last-overlap-sharp-width.md) and [pressure period](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) supply a shared proof move: the third observable is not a new register, yet must be tested in its own direction.
