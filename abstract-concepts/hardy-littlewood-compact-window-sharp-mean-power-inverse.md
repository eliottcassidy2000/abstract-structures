# A compact twin window needs only mean-power cancellation

The compact weight from [Euclid's backward inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/70512d116526b2912face3c5a870b9c5044be88b/abstract-concepts/hardy-littlewood-single-compact-exponential-window.md) and [the forward dyadic inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/89ccd04eb22ef7dd12058544219d44621be8f23d/research/hardy-littlewood-compact-dyadic-window-sharp-inverse.md) does not require a pointwise bound on its errors. **Mean absolute cancellation on sliding log intervals of one fixed length is equivalent to the triangle-deficit estimate.** For general mean-power reads the sharp recovery exponent is p/(2p+1), 1≤p≤∞ (interpret p=∞ as 1/2).

Let h=log 2, let f(t)=A(e^t)/V(e^t)−1 as before, and B(t)=∫₀ʰe^(−z)f(t+z)dz. For 1≤p<∞ let
`E_p(t)=[sum_(j≥0) 2^(−j/2) ∫_(t+jh−h/2)^(t+jh+h/2) |B(u)|^p du]^(1/p)`.
For p=∞ use the supremum over the same half-line. Then, for large t and small E_p(t),
`|f(t)| ≪_p E_p(t)^(p/(2p+1))`.
Consequently the normalized triangle deficit is O(E_p(t)^(2p/(2p+1))+V(e^t)^(-2)) in the established board normalization. In particular mean-square read error gives exponent 2/5 for the count or 4/5 for the deficit; mean absolute error gives 1/3 or 2/3, respectively. If the ordinary sliding mean absolute B over length h tends to zero, its tail supremum tends to zero and bounds E_1. Conversely f→0 gives B→0 uniformly on tails. This is an equivalent signed-window target for the actual primes, not a proof of its cancellation.

## Proof

Distributionally (1−D)B=f−(1/2)f(·+h). Test its geometric inverse against a nonnegative smooth bump of integral one, supported in either (t−δ,t) or (t,t+δ); require δ<h/2. The remainder tends to zero since f(u)=O(u²) for the true count, and the same proof holds for general monotone integer counts dominated by x. Hölder in each shifted bump and the geometrically weighted sequence Hölder inequality give
`|∫ f φ| ≪_p E_p(t) δ^(−1−1/p)`.
Indeed ||φ+φ′||_(p′)=O(δ^(−1−1/p)), and sum 2^(−j)||B||_(p,I_j) is bounded by a constant times E_p. Monotonicity of A and a uniform bound on the log derivative of V allow the two one-sided test averages to sandwich f(t) within O(δ+E_p δ^(−1−1/p)). For example on the forward side 1+f(u)≥exp(−Cδ)(1+f(t)); on the backward side reverse the bound. Take δ=E_p^(p/(2p+1)); the p=∞ case is identical with derivative L¹ norm.

## Sharp on monotone integer counting models

Take a fixed smooth compactly supported η with η′(0)≠0, center at a very large t₀, and let g(t)=cη((t−t₀)/a)a² for small fixed c>0 and scale a→0. Define f=(1−D)g. Then |f(t₀)|≈a, while B(t)=g(t)−g(t+h)/2 is supported in two O(a)-length intervals and has amplitude O(a²). Thus E_p(t₀)≪a^(2+1/p). Moreover f is O(a) and its derivative is O(c), so V(e^t)(1+f(t)) is nonnegative and increasing for large t, with x-derivative O(log^(-2)x). Round it down after sampling at each integer x; the resulting step count increases by at most one per integer and incurs error O(1/V) uniformly in the windows used. Take t₀ large enough at each scale to make this negligible. No larger uniform inverse exponent holds in this deterministic class.

Archive comparisons: [the overflow inverse and interval alias](https://github.com/eliottcassidy2000/math/blob/f3072703f7c073a53ee9483a035d0b96d57361fa/research/gilbreath-overflow-optimal-noisy-inverse-and-single-twin-window.md) motivate distinguishing read norms; [prime-run wheel Hessians](https://github.com/eliottcassidy2000/abstract-structures/blob/990640db694038dd857177eb470547395a86d185/abstract-concepts/wheel210-gap-energy-sharp-phase-flip-toll.md) illustrate why averaging the original observable is not the same as altering the strip; [the integral perimeter recovery height](https://github.com/eliottcassidy2000/math/blob/33c8b243c1fa3a00d41f3c7ac7e73ad4c6c2021a/research/relative-perimeter-offset-sharp-integral-recovery-height.md) separates injectivity from quantitative inverse stability. None of those finite models proves a prime estimate.

## Two opposite tapers make the mean-power bound strictly local

[Gauss’s local two-taper determinant](https://github.com/eliottcassidy2000/math/blob/c20843dd8383137aac3d04852fab5b181c1d8f1a/research/hardy-littlewood-two-directed-tapers-local-square-root.md) combines with the sharp L^p argument above. Write a=e^(−H), P(t)=∫₀ᴴ e^(−z)f(t+z)dz and Q(t)=∫₀ᴴ e^(−z)f(t−z)dz. Then (1−a²)f=(1−D)P+a(1+D)Q(·+H). Thus local L^p control of P(u) and Q(u+H) on a fixed neighborhood of t, with no past or future bounds, gives the same exponent p/(2p+1) by the same two bumps.

For sharpness in this strictly local two-taper case, use g(u)=c b³η((u−t)/b) with η smooth, compactly supported, η''(0)≠0, and f=(1−D²)g. The upper and lower exponential moments of f both vanish after integration over its whole support. More explicitly P=(1+D)[g−a g(·+H)] and Q=(1−D)[g−a g(·−H)]. Hence the read errors have amplitude O(b²), supported on intervals of total length O(b), while f(t) has size comparable to b. Its derivative is O(c), which again permits a monotone integer counting model via the rounding argument. So two tapers remove the history requirement, but do not improve the sharp local exponent.
