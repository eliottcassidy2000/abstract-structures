# Arbitrarily many crossings of actual equal-cut reliability curves

The [one-crossing construction](https://github.com/eliottcassidy2000/abstract-structures/blob/84403a2468714cb582cf9d8d94a26fe75f654508/matrix-tournament/masked-products-prescribed-renyi-crossings.md) generalizes: **for every k≥0, two positive integer block masks with the same cut ranks can have exactly k transverse crossings of their optimized equilateral two-error reliability curves**. The proof is not just a construction of k crossings of the Rényi or dual curves: the optimizations on the two sides can use different multipliers.

## Construction

Select k distinct rational numbers s_j strictly between 4/3 and 2. Set the signed integer multiplicities c_i on widths x_i=B^i by the polynomial with roots B^0, B^1, B^2 and B^(s_j). Choose the positive integer base B to clear rational powers. As in the previous note, its signed width moment D(s) has exactly the specified simple real zeros. The signs alternate across the k interior zeros. The two masks for parameter M have respective multiplicities
```
m_i^A = M + max(c_i,0),     m_i^B = M + max(−c_i,0).
```
They have equal block counts, widths and squared mass because D vanishes at 0,1,2, regardless of M. Take a common inner dimension so every cut rank agrees.

## Sending the crossings through the optimization

Use the [equilateral reliability dual](https://github.com/eliottcassidy2000/math/commit/48f40c4117ce82fcc3dc4c5be3d77b7944861232). At error exponent η>0 the two rates, modulo the shared log mass, are minima of F_A(λ)+2ηλ and F_B(λ)+2ηλ over λ≥0. Here
```
F_i(λ) = (3/2+λ) log₂ sum_b (x_b² / S)^alpha,
alpha = (1+λ)/(3/2+λ).
```
The dual gap has precisely the k simple zeros where 2alpha=s_j, and its sign is that of D(2alpha). Adding the same multiplicities has not changed these zeros: the power sums, divided by the same normalization, differ by the original D.

For each of the k+1 sign intervals in λ≥0, choose one finite positive interior multiplier. On the reference mask with exactly one block of each width, each chosen multiplier corresponds to a distinct positive η with that unique optimizer: use the divergence of the tilted distribution from its untrimmed norm law as in the reliability formula. The correspondence is strictly decreasing. As M grows, the two new optimizing multipliers at these separating η's both converge to the reference multiplier. Indeed, after subtracting the common (1/2)log₂ M term the objectives converge on compact multiplier intervals to the reference objectives. At each fixed positive η they are uniformly coercive, since the normalized log-sum term after subtraction is uniformly bounded for 2/3≤alpha≤1, and 2ηλ grows. Uniqueness implies convergence. Equivalently the grouped tilted distributions and divergences converge and can be inverted.

For M large enough, at each separating η both optimizers are inside the intended sign interval. The sign of the optimized rate gap there is the same as the dual sign: if the dual gap is positive at A's optimizer then the primal gap is positive, and if negative at B's optimizer the primal gap is negative. Hence the rate gap alternates at the separators.

Between two separators both optimizers move monotonically downwards in λ, so they can straddle only the single dual zero in that segment. At any equality, evaluate the dual gap at A's and B's optimizers; it is ≤0 at A's optimizer and ≥0 at B's. They must therefore straddle that single dual zero, and cannot both equal it, since its derivative is nonzero and both interior first-order conditions would then be identical. The derivative of the primal gap is 2(λ_A−λ_B). It has a strict fixed sign at every equality in that segment (the direction determined by the dual sign change). Thus there is exactly one crossing per segment. Outside these segments monotonicity confines both optimizers to regions of fixed dual sign, so no more equalities are possible for positive η. At η=0 the common power-square root is simple, so the Shannon gap is nonzero. This also excludes a hidden endpoint equality.

## Two-crossing numerical illustration

At widths 1,2,4,8,16,32 one can use signed multiplicities (−168,398,−345,140,−27,2), coming from (z−1)(z−2)(z−4)(z−3)(2z−7). It has two interior power-sum roots because 2^(4/3)<3<7/2<4. Add M common copies of each width and split the signed multiplicities. The theorem applies for all sufficiently large M. With M=100 a numerical dual evaluation finds crossings near 0.00517 and 0.02863; these finite decimal values are illustrative, not used in the theorem.

The result concerns the exact local marked spectral model under the cited Frobenius assumptions. It does not assert a wire-network realization of that optimum or a global gluing theorem.
