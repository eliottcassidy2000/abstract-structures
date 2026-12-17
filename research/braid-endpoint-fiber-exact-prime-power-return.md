# An endpoint-flat braid whose marked period grows one p-adic digit at a time

This extends the [earlier braid and arithmetic tensor sessions](https://github.com/eliottcassidy2000/math/blob/9e80479a63eb1125f6281ed376091a21845a35f1/research/braid-transport-arithmetic-tensor-geometry-archive-concordance.md). Their finite étale braid changes the marked factorization without changing the endpoint operator. The marked tournament seam and Smith-delay examples suggest measuring the full return period of the changed factorization at each precision.

Let p be odd, s≥1, λ=1+p^s, H=diag(λ,1), A=I+E₁₂ and B=A⁻¹H, all over Z_p. Use the standard Hurwitz crossing β(A,B)=(B,B⁻¹AB). The ordered product H stays fixed under each crossing. Direct multiplication gives
```
β²(A,B)=(H⁻¹AH,H⁻¹BH).
```
Thus after m double crossings the first factor is A_m=I+λ^(−m)E₁₂, and the second is A_m⁻¹H. These are integral throughout, so this is not an intermediate-denominator example.

For m≠0, the difference A_m−A has exact valuation s+v_p(m). Indeed for odd p the binomial expansion shows taking a p-th power of 1+x of positive valuation raises v_p(x) by exactly one; taking a prime-to-p power leaves it unchanged. Applying this to λ, and observing that inversion multiplies the difference by a unit, gives the result. It follows that the marked factorization modulo p^N has exact period
```
p^max(N−s,0)
```
in double crossings. An endpoint observer sees period one at every precision.

In the named tensor frame let D=e₁⊗e₁⊗e₁+e₂⊗e₂⊗e₂. Mark one comparison leg with A_m. Then
```
((A_m−A)⊗I⊗I)D = (λ^(−m)−1)e₁⊗e₂⊗e₂.
```
The one mixed coefficient therefore detects the whole return filtration, with no earlier or later threshold than the actual marked pair. This is a concrete continuation of the [marked middle-port product](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ramanujan_tournament_frobenius_registered_seam_tensor_20261212.md): composing the pair gives H and erases the crossing count; retaining one named factor in the tensor gives its exact residue modulo the period. The matrices are weights carried by marked tournament seams, not unweighted tournament invariants, and this establishes no global height comparison.
