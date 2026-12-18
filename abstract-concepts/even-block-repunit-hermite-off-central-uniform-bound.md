# The central wheel discrepancy dominates all raw weight discrepancies

For each phase i (mod L), allow 2m_i free binary digits at that phase, with m_i nonnegative integers. Let q=2^L−1, M=Σ_i m_i and r*=Σ_i m_i 2^i mod q. Other digits can be frozen; translate r* by their residue. Write A_k(r) for the number of free words at weight M+k and residue r, and D_k=binom(2M,M+k). Then exactly
```
|q A_k(r)−D_k| ≤ q A_0(r*)−D_0
```
for every residue and weight. The right side is a genuine maximum, since the equality case is (r*,0). The theorem allows arbitrary removed or frozen sites so long as the remaining number of sites at each phase is even; it gives a center comparison for that *new* geometry, not a guarantee that the new center mixes as well as the unpinned one.

## Exact proof

For each nontrivial q-th root character indexed by h, put φ_i=2πh2^i/q. On the weight contour z=e^(iθ), the centered generating product is
```
∏_i z^(−m_i)(1+z e^(iφ_i))^(2m_i)
    = exp(2πi h r*/q) ∏_i (2 cos((θ+φ_i)/2))^(2m_i).
```
The second factor is nonnegative for every θ. Character inversion gives q A_k(r)−D_k after omitting the trivial character and integrating with e^(−ikθ). Each integrand is now a nonnegative amplitude times a unit phase. Erase the phases and obtain exactly the centered discrepancy at r*. All cases m=2,3,4 with common m_i=m, 2≤L≤7, were checked by direct histogram recurrence for every residue and weight (27,900 comparisons).

## Hermite profile when all phase counts are equal

Fix m_i=m≥2 and take |k|≤C√L. Let u=k√(2/(mL)) and let He_n be the probabilists' Hermite polynomial, determined by d^n/du^n exp(−u²/2) = (−1)^n He_n(u) exp(−u²/2). At r*=0 the sharp signed profile is
```
q A_k(0)/D_k − 1
 = [κ_m/(2m)^m] (−1)^m He_(2m)(u) L^(1−m) + O_(m,C)(L^(−m)),
κ_m = 2(2/π)^(2m) (1−2^(−2m)) ζ(2m).
```
At *every* residue the exact bound above and the centered asymptotic yield
```
|q A_k(r)/D_k − 1|
 ≤ exp(u²/2) [K_m L^(1−m) + O_(m,C)(L^(−m))],
K_m = κ_m (2m−1)!!/(2m)^m.
```
The Hermite zeros give cancellation at the marked residue zero, not a claim of cancellation at every residue. For four blocks, u=k/√L and the normalized zero coefficient is (u⁴−6u²+3)/(48L): nearest integer weights corresponding to u=±√(3±√6) give O(L^(−3/2)) at zero.

To prove the expansion, use the [even-block carry trace at global balance](https://github.com/eliottcassidy2000/abstract-structures/blob/5f244d951e403df5c3980369315ca5f82b5e6b0b/abstract-concepts/central-even-block-repunit-wheel-parity-constant.md). Its N is now the coefficient z^k instead of z^0. Equivalently a raw column with S ones has difference d=S−m after complementing a fixed half; subtracting m in all phases does not change the residue. The extreme carries omitted there contribute only at the two extreme weights, never here. The transfer-minus-binomial integrand on its unique saddle equals the binomial one multiplied to leading order by L κ_m θ^(2m)/2^(2m). The additional Fourier phase e^(−ikθ) has unit modulus and preserves the error estimates; after rescaling θ=y√(2/(mL)) it becomes e^(−iuy). The Gaussian Fourier moment divided by the Gaussian Fourier mass is (−1)^m He_(2m)(u). Stirling gives D_0/D_k=exp(u²/2)(1+O_(m,C)(1/L)); it also keeps the normalized Gaussian denominator bounded away from zero on the stated window. No primality indicators enter.

## Three archive links

- [Blue/black tournament tiling flip-pairs](https://github.com/eliottcassidy2000/math/blob/f18540d9dcb8acc00acab972a6d5f351294beeeb/05-knowledge/results/tiling_graph_topology.out): complementary pairs are counted before projection to isomorphism classes. Here the even free counts must be registered *phase by phase* before the residue projection; even overall cardinality does not make the individual cosine factors nonnegative.
- [Lonely-runner θ-deformation](https://github.com/eliottcassidy2000/math/blob/87706e843081a0c924398e7f65a86f9cf5e53d0e/07-reflections/four-wild-constructs-lagrange-deformation-staircase-partitions-opus-S408.md): a ranking at a single parameter does not determine perturbed behavior. Here the zero residue maximizes through a raw absolute envelope, but moving the weight reverses its signed discrepancy at explicit Hermite roots.
- [Camion second-order tournament zeros](https://github.com/eliottcassidy2000/math/blob/8687b790e400b3cce05e980861261d76ada852cc/01-canon/theorems/THM-4750-the-camion-function-strong-tournament-counts-interpolate-p-adically-at-half-speed-fermat-quotient-curvature-wieferich-collapse-second-order-zeros-in-pairs-and-the-camion-limit.md): zero classes require the next coefficient instead of the coarse congruence. The analogous finite test here is to compare the nearest integer weights on opposite sides of a Hermite root; this is a real asymptotic profile, not p-adic interpolation.
