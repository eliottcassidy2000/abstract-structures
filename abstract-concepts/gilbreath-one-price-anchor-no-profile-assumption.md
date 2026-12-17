# A single anchored price transfers the whole upper band without assuming a limit exists

The [weak Brownian curvature classification](https://github.com/eliottcassidy2000/math/blob/fcf4fe7b7375beb3f92c9f958c5c25f3f36d8e66/research/gilbreath-complete-weak-diffusive-price-profile-classification.md) yields one-price rigidity if the scaled score already has a finite limiting profile. No such global convergence assumption is actually needed. A finite comparison at a single price controls all higher prices, with sharp coefficient one on the remaining defect.

Assume weak empirical Brownian block convergence of the sign tape at scale h, at every fixed diffusive horizon, with variance rate v and N/h²→∞. No moments are assumed. Define H_h(r)=h[F_h(hr)−hr+1/2] as before, using the true matcher. For a fixed a>0 set
```
E_a = limsup_h H_h(a) − v/(4a),
```
and suppose E_a is finite. Then for each r>a,
```
0 ≤ liminf_h [H_h(r)−v/(4r)]
  ≤ limsup_h [H_h(r)−v/(4r)] ≤ E_a.
```
In particular if E_a=0, the true profiles converge uniformly on compact subintervals of (a,∞), and their scaled curvature on every strictly interior band converges to Brownian curvature. This also proves convergence of the rescaled slope at every price strictly above a.

## A bounded starting price and a decreasing residual

Let I_h(r) be h/(2N) times the ideal signed switching reward with cost 2hr. The [sign/deletion comparison](https://github.com/eliottcassidy2000/math/blob/33ad6dbce512447388c04e0b0824fcb5b17daa0b/research/gilbreath-growing-wheel-saturation-exact-coefficient.md) sandwiches H_h(r) between I_h(r+1/h) and I_h(r−2/h) up to o(1). In particular I_h(a+1/h)≤H_h(a)+o(1). We cannot simply replace a+1/h by a in the ideal score: a rare block could put a steep slope immediately to the left of a. Instead keep this shifted anchor in the block comparison.

At horizon T split into full blocks and a final remainder. For b>a, use any sequence b_h→b, so that eventually b_h≥a+1/h. On each full block apply the common cutoff χ_M(W_(a/2)), with W_r the continuous switching functional and χ_M supported where W_(a/2)≤2M, equal to one where W_(a/2)≤M. The discarded rewards at b_h are no larger than at the shifted anchor, because W_r decreases in r. The final remainder has the same monotonicity and can be discarded from the bounded Brownian piece. Joining the blocks costs at most the wall price once per seam. Thus
```
limsup_h [I_h(b_h)−I_h(a+1/h)]
 ≤ E[χ_M(W_(a/2))(W_b−W_a)]/(2T) + O_b(1/T).
```
For completeness, weak convergence applies even with these moving prices. On the cutoff, W_(a/2) bounds W_r for r≥a/2. For any convex nonnegative decreasing function W, its slope at r≥3a/4 has absolute value at most W_(a/2)/(r−a/2); use the secant from a/2 and monotonicity of slopes. Thus perturbing r by O(1/h) under the cutoff costs O_a(M/h), and the remaining fixed bounded functional is continuous in the uniform path topology.

Send M→∞, then T→∞, using the Brownian finite-block mean vT/(2r)+O_r(1). This gives the upper bound on H_h(b) by taking b_h=b−2/h. For the lower bound use the same nonnegative cutoff at b+1/h, forget the nonnegative residual and send M,T to infinity. Local uniformity and derivative convergence in the zero-defect case follow from convexity and the smooth limiting profile, by bounding both derivatives between secants. The constant one cannot improve in the weak model: constant-sign slabs can add the same positive constant at all scaled prices.

The trade is an empirical path limit plus one arithmetic score estimate, not a global moment bound or a presupposed limiting response. No such estimate at the anchor is proved for the primes here, and this does not bound the integer Gilbreath wall.
