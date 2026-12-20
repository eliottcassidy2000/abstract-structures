# A fixed co-singleton layer has only linear inverse cost at completion

For an unrestricted early law the [named after-span inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/587c03c71983f15719a0dcdeec5b39bf73cb87a3/abstract-concepts/gilbreath-named-inverse-gumbel-amplification.md) can amplify errors by exp(M log M+O(M)) near completion. Knowing there is exactly one previously covered name changes the scale dramatically: the sharp factor on this fixed layer is Θ(M). The coefficient is an explicit one-dimensional Poisson optimization, building on [the finite co-singleton formula](https://github.com/eliottcassidy2000/math/blob/6f9d5c6d06de18f51416cee5069b2cf95d891cd7/research/hardy-gilbreath-named-wheel-fixed-layer-inverse.md).

Take M names, early states of size h=M−1, and independent subsequent marked-safe draws hitting any specified name with probability b_p and at most one name per draw. Assume M b_p<1 and the after-span denominators p−k are distinct integers at least M. Let h∏(1−b_p)→λ with 0<λ<∞. If A_M is the sharp TV error amplification on this layer, then
```
A_M/M  →  1 / min_(0≤α≤1/2) F_λ(α),
F_λ(α) = ½ E|X/α − Y/(1−α)|,
X∼Pois(λα),  Y∼Pois(λ(1−α)) independent,
F_λ(0) = λ.
```
In particular λe^(−λ)≤min F_λ≤F_λ(1/2)<λ. There is no claim here that the balanced split always minimizes the coefficient.

## Proof

On the early signed mass of the missing name, [the symmetrization argument](https://github.com/eliottcassidy2000/math/blob/6f9d5c6d06de18f51416cee5069b2cf95d891cd7/research/hardy-gilbreath-named-wheel-fixed-layer-inverse.md) reduces to k positive names of mass 1/k and M−k negative names of mass −1/(M−k), with k≤M/2. Let α=k/M and R be the final survivor count starting from any fixed h-set. Conditional on R=r, let J count positive names in a uniform r-subset of *all M* names (a hypergeometric draw). If q_{h,r} is the probability of a specified r-output from an early containing atom, then Pr(R=r)=binom(M−1,r)q_{h,r}. The named signed mass at that output is minus q_{h,r} times the sum of early missing-name masses inside the r-set. Thus M times the forward TV ratio at split k is
```
E [ M/(M−R) · ½ E(|J/α − (R−J)/(1−α)| | R) ].
```
The final count R converges to Pois(λ): for each fixed l its factorial moment is (h)_l ∏(1−l b_p), and the replacement by (h)_l ∏(1−b_p)^l has relative error O_l(1/M). All factorial moments are bounded above by (h∏(1−b_p))^l. This supplies uniform tails: the inner expectation after halving is at most R, on R≤M/2 the prefactor is at most two, and on R>M/2 the integrand is at most M² with probability O(M^−4) by the fourth factorial moment.

Along any subsequence α→α₀>0, for each fixed r the hypergeometric converges to Bin(r,α₀), and Poisson splitting gives the stated limit. Along α→0 and fixed r, the J=0 term contributes r/2 in the limit, J=1 contributes r/2, and J≥2 is negligible since E[J(J−1)]=O_r(α²). Thus the limiting ratio there is λ. These arguments also prove continuity of the objective at zero, so subsequence compactness and approximation of any α by k/M give convergence of the discrete minima. The event R=1 contributes λe^(−λ) for every α. At α=1/2, F_λ=E|X−Y|<E(X+Y)=λ because both are positive with positive probability. This proves the bounds and the linear scaling.

This concerns inversion for a distribution of residue phases, not identification from a single prime tape.
