# Finite-strip resolution of the alternating half-gap tradeoff

The [small-penalty expansion](https://github.com/eliottcassidy2000/math/blob/33ad6dbce512447388c04e0b0824fcb5b17daa0b/research/gilbreath-growing-wheel-saturation-exact-coefficient.md) is asymptotic in both length and price. For a strip of N independent fair residue sites, let M_N(λ) be its optimal retained-site count minus λ times its wrong selected half-gaps (free incoming phase, no gap before the first selection). Uniformly for 0<λ≤1/8,
```
E M_N(λ) = N(1−λ/2+λ²/4+O(λ³)) + O(1).
P(|M_N(λ)−E M_N(λ)|≥t) ≤ 2 exp(−t²/(2Nλ²)).
```
Both estimates have absolute constants. In particular the exact quadratic gain is visible on a single fair strip when Nλ²→∞ and λ→0. No assertion is made about actual prime strips.

## A quadratic telescope replaces the stationary-limit step

Use the [two-state sign-switch bound](https://github.com/eliottcassidy2000/abstract-structures/blob/c873051c1b4ae45f50f82ca39dc590919987cdfd/research/gilbreath-fair-matcher-small-penalty-curvature.md) with prices c=1±2λ. At a wall c=hλ with h integer, let Y_i be the difference between the two clamped best scores divided by λ. It is the simple symmetric walk on −h,…,h, held at the boundary on attempted outward steps. Set the initial scores to zero; forcing one starting sign costs at most c. With A_i,B_i the two scores and V_i=(A_i+B_i)/2, the one-step drifts are
```
E[Y_(i+1)^2−Y_i^2 | Y_i] = 1 − (2h+1)/2 · 1_{|Y_i|=h},
E[V_(i+1)−V_i | Y_i] = λ/4 · 1_{|Y_i|=h}.
```
The first identity comes from the inward step and the hold having equal probability at the boundary. The second comes from raising the lower score by λ only on an outward attempted step. Eliminating the boundary indicator and summing gives the exact finite-length expectation
```
E V_L = λ/(2(2h+1)) · (L − E Y_L²)
```
for Y_0=0 and V_0=0. The correction is at most λh²/(2(2h+1)) ≤ c/4. The better terminal score differs from V_L by at most c/2. For noninteger c/λ use the adjacent integer walls and monotonicity in c. Their leading rates differ by O(λ³) for c near one, and both have O(1) finite bias. The two phase-switch comparisons therefore give the displayed mean estimate, with the first-site convention costing only O(1).

## A one-site perturbation does not accumulate over the strip

Fix a subsequence and its initial phase. Changing one residue bit leaves its retained sites unchanged; if selected, it toggles only the gaps incident to that selected site, at most two. Its score changes by at most 2λ. Maximizing over subsequences and phases preserves that bound. The bounded-differences inequality (or the exposure martingale plus the interval form of Hoeffding's lemma) then gives the stated tail. This is a residue bit, not a half-gap bit: the latter can complement an entire suffix.

Taking t proportional to Nλ² makes the tail exponentially small in Nλ². Also the mean error O(Nλ³+1) is o(Nλ²) in the stated regime. Thus a phase cost of order λ⁻¹ needs strips on the order of λ⁻² to distinguish the quadratic gain at fixed confidence. This is a precision bound for the finite fair-bit experiment, separate from the arithmetic height estimate.
