# Regenerative overflow tracks the quadratic bias even when it oscillates

The [finite-limit bias formula](https://github.com/eliottcassidy2000/math/blob/dc4512ecd201964a3026f90f9accb5bb74ecf06a/research/gilbreath-regenerative-price-bias-from-intrinsic-overflow.md) extends without assuming convergence of the overflow charge. Keep its hypotheses on the stationary regenerative model and on the Brownian base of variance rate v. Write B for the ordinary cycle length and O_x for the overflow of the ordinary zero-return residual cycle, clipped at wall x starting at zero. Replace the limit hypothesis by
```
sup_(x≥1) x E O_x < ∞.
```
Then the limiting expected true inverse-price score per site satisfies
```
x [F(x)−x+1/2] = v/4 + x E O_x/(2 E B) + o(1).
```
Thus the lower and upper subsequential quadratic coefficients are exactly the corresponding bounds for the same-scale cycle charge, shifted and normalized. This is for the synthetic regenerative model, not for primes.

## Why a wall shift cannot erase a bounded oscillation

Write W_x for the free switching payoff of an ordinary residual cycle, with cost 2x per switch. Its terminal absolute clipped phase differs from O_x by at most x on M≥x, where M is maximum absolute cycle height. On M<x both are zero: nothing clips and the cycle returns to zero. Consequently, uniformly on compact positive ranges of c,
```
h |E W_(ch)−E O_(ch)| ≤ c h² P(M≥ch) → 0.
```
The last step uses the retained ordinary-cycle assumption E M²<∞. In particular the functions c↦h E W_(ch) are uniformly bounded on each compact positive interval. They are convex and nonincreasing because the free payoff maximizes affine functions of the wall. Secant bounds therefore make them uniformly Lipschitz on every strictly smaller compact interval. The functions c↦h E O_(ch) inherit the same comparison with an additional uniform o(1). In particular fixed small wall shifts cost at most a constant times their scaled size in this comparison; an O(1) physical wall shift costs o(1).

## Add the rare piece in expectation at the same scale

Take a length floor(Th²) block, separate high residual cycles at height ηh as in the finite-limit proof, and compare the high-only stationary local charges to fresh clipped overflow. For each wall ch with c>η the scaled expectation is
`(T/E B) h E O_(ch)+o(1)`.
The discrepancy bound is O(h) per touched high cycle, and their expected number is o(1), from stationary length bias and the ordinary second moment. On the event of touching such a cycle the base payoff has expectation o(h) at any fixed positive scaled wall, by its uniform integrability. On the complement the high path vanishes. The low residual has prefix sup norm O(ηh), which can be absorbed by a small scaled wall shift and an additive O(ηh).

Apply the two-sided wall-shift comparison of the finite-limit proof, now using the uniform Lipschitz estimate for the cycle charge instead of convergence of that charge. At any fixed c the difference between expected total switching payoff divided by h and
`E W_c(sqrt(v)B_T)+(T/E B) h E O_(ch)`
tends to zero: first fix the shift and take h→∞; then send the scaled shift and η to zero. Here B_T denotes the standard Brownian path on the time interval [0,T]. The same squeeze allows O(1) physical wall shifts, so it applies to the true deletion matcher. Join successive blocks with the free-phase seam error and then let T→∞. The Brownian term divided by 2T is v/(4c)+O_c(1/T). Take c=1 to obtain the formula.

The result identifies all subsequential biases without requiring a smooth or regularly varying cycle-length law. It does not supply a regenerative model for consecutive primes or the deterministic Hardy–Littlewood cancellation.
