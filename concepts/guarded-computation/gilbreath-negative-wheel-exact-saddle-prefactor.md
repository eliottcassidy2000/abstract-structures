# The exact prefactor and the width of an extreme negative event

Use the [negative-wheel saddle calculation](https://github.com/eliottcassidy2000/math/commit/92c0235a05df05c13291d20ae7d7fb055f65d181) with the same assumptions: all fixed residual index densities exist and index two has positive density. Write (W=-\log L), (K(t)=\log \mathbb E e^{tW}), (x_t=K'(t)), (\sigma_t^2=K''(t)\sim A/(t\log t)), and (I(t)=tx_t-K(t)). Then, for each fixed real b,
```
  Pr(W > x_t + b/t) ~ exp(−I(t)−b) / [t σ_t sqrt(2π)].
```
In particular under the original law, conditioned on W>x_t, the excess t(W−x_t) tends to an exponential of mean one. The width of the original rare event is 1/t, not the much larger Gaussian fluctuation width σ_t under the tilt.

## Uniform Fourier bridge

Let ψ_t(τ) denote the characteristic function at raw frequency τ under exponential tilting by t, centering at x_t if desired. Use just index-two primes. For p in [4 max(t,|τ|), 8 max(t,|τ|)], the t-tilted local probabilities of J=1 and J=2 are each bounded below uniformly: in the original law both are bounded below at index two, and t times the local range is bounded on this interval. Their raw gap is log((m−1)/(m−2)), Mertens-independent and comparable to 1/p. The frequency times that gap is bounded below by c|τ|/p and above by a constant strictly below π for large t. Expanding the squared characteristic function using that one pair of outcomes, one gets a factor at most exp(−cτ²/p²). The density assumption gives ≫max(t,|τ|)/log max(t,|τ|) such primes on every sufficiently large interval of this form. Multiplying factors yields
```
|ψ_t(τ)| ≤ exp(−c τ²/(t log t))           for |τ|≤t;
|ψ_t(τ)| ≤ exp(−c |τ|/log |τ|)           for |τ|≥t.
```
In particular this argument does not need a separate small-order reservoir in the high-frequency bank. The same density assumption used for curvature supplies both bands.

## Local limit and undoing the tilt

The characteristic function of Z_t=(W−x_t)/σ_t under the tilt is ψ_t(u/σ_t) with the appropriate centering. The cited Lyapunov estimate gives pointwise Gaussian convergence. On |u|≤tσ_t, the bound above is O(exp(−c' u²)); beyond this range its L¹ norm is at most 2 σ_t ∫_t^∞ exp(−c v/log v) dv=o(1). Thus the characteristic functions converge in L¹, and Fourier inversion gives uniform convergence of tilted densities f_t to the standard normal density. A weak Gaussian limit alone cannot justify the next calculation, as the readout window has shrinking width on that scale.

Undo exponential tilting exactly:
```
Pr(W>x_t+b/t) = exp(−I(t))/(tσ_t) ∫_b^∞ exp(−v) f_t(v/(tσ_t)) dv.
```
Since tσ_t→∞, dominated convergence makes the integral e^(−b)/sqrt(2π). Taking a ratio at b and 0 proves the excess assertion. This describes the limiting local likelihood, not prime occurrence or the extremes of an individual finite-cap bank.


**Joint marks after crossing the threshold.** The [conditioned Gaussian mark theorem](https://github.com/eliottcassidy2000/math/commit/551dd6be72dec33cc7532af06853b6eb315636ac) places the index-two Fourier reserve outside any prescribed compact mark windows. After conditioning, the tilt covariance B becomes B−ccᵀ/A, while the 1/t exponential overshoot stays independent. Two disjoint index-two counting bands, independent under the tilt, acquire strictly negative limiting covariance under the rare-event condition. Same density assumptions and limiting-wheel scope.
