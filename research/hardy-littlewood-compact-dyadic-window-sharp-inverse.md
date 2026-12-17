# One compact dyadic window is equivalent to the twin triangle-deficit estimate

The [forward overflow inverse](https://github.com/eliottcassidy2000/math/blob/f3072703f7c073a53ee9483a035d0b96d57361fa/research/gilbreath-overflow-optimal-noisy-inverse-and-single-twin-window.md) uses a smooth second-order filter with infinite support. One can instead use one compact window at the fixed physical ratio 2, with a first-order and sharp inverse.

Let A(X) count twin primes, V(X)=2C₂∫₂ˣ du/(log u)², f(t)=A(eᵗ)/V(eᵗ)−1. Define one moving statistic:
```
H(X) = X ∫_[X,2X] (A(u)/V(u)−1) du/u².
```
Then H(X)→0 if and only if f(log X)→0. More precisely, if ε=sup_{Y≥X/2}|H(Y)| is small, then |f(log X)|≪√ε. Under the [board identity](https://github.com/eliottcassidy2000/math/blob/d85ab97d08f86b4c85351f5dfd9cce938c984d8a/research/heraclitus-twin-triangle-deficit-two-log-windows-pell-recovery.md) this yields normalized triangle deficit O(ε+V(X)⁻²). No estimate of H on the actual primes is asserted.

## Proof: remove the far endpoint by geometric iteration

Write h=log 2 and B(t)=H(eᵗ). The kernel is exp(−z) on 0≤z≤h. In distributions,
```
(1−D)B(t) = f(t) − ½ f(t+h).
```
Thus for any smooth normalized test φ in a log-radius δ≤h around t,
```
∫ f φ = Σ[j≥0] 2^(−j) ∫ B(u+jh)(φ(u)+φ′(u)) du.
```
The remainder tends to zero because f(t)=O(t²) (use A(X)≤X). Using separate nonnegative one-sided test bumps of width δ costs O(ε/δ), not O(ε/δ²). Since A is nondecreasing and (log V(eᵗ))′ is bounded for large t, averaging forward gives an upper bound for f(t) of O(δ+ε/δ), averaging backward the corresponding lower bound. This argument also handles values at count jumps. Choose δ proportional to √ε. The converse follows immediately from the positive window and its fixed mass ½. In frequency language the window multiplier is (1−2⁻¹ exp(iωh))/(1−iω): the numerator stays between ½ and 3/2 in modulus, so there is neither a missing logarithmic frequency nor a second derivative to pay for. The estimate uses a supremum of shifted measurements, not a single observation at X.

## Sharp even among ordinary integer counting functions

Use the model f(t)=c cos(ωt)/ω with c>0 sufficiently small. For large t, V(eᵗ)(1+f(t)) increases and its derivative with respect to X=eᵗ is O((log X)⁻²), uniformly in large ω. Round down at integers, then use the step count on the real line. The resulting counting function rises by at most one per integer and changes f and H by O(1/V(X)) at large X. At arbitrarily late oscillation peaks the unrounded f has amplitude c/ω, while the uniform forward H tail has size Θ(1/ω²). Thus the square-root loss is genuinely optimal with these deterministic constraints.

In arithmetic terms the unit marked twin at p≤2X contributes the positive weight X∫_[max(p,X),2X] du/(u²V(u)) before subtracting the mass ½. This specifies a signed finite-window target. Proving cancellation for this weight, rather than its inversion or a synthetic phase law, remains the open step.
