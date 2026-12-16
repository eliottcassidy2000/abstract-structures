# The clean-tail repair threshold has a Hermite scaling law

The [strict all-degree bias criterion](https://github.com/eliottcassidy2000/math/blob/f7294105b7101d6fd5784d08f4a26fa304efd9c1/research/gilbreath-normalized-clean-tail-exact-root-repair-boundary.md) fixes the prime continuation and varies the initial all-live mass. Here vary where the prime continuation **starts**, not where a fixed bank terminates. The two scales are different.

Fix k≥2 retained sites and L protected marks. Start an all-clean remainder at the primes p>X, beyond the span of those marks and the retained sites. Each deletion rate is r_p=1/(p−L). Write
```
sigma² = S2 = sum r_p²,   S_j = sum r_p^j,
eta = S3/sigma³.
```
For the normalized all-live limit H_X(x), center at x=−1 and zoom by sigma. Then
```
sigma^(−k) H_X(−1+sigma z)
  = He_k(z) + (eta/3) He_k'''(z)
    + O_k(sigma + eta² + S4/sigma⁴)
```
coefficientwise. Here He denotes the monic probabilists' Hermite polynomial. In particular all k roots, after centering and scaling, converge to the distinct Hermite roots. The third-order term determines which symmetric well fails first.

## Consequence for exact repair

Let c_k be the depth of the shallowest negative local minimum of He_k, and let xi_k be the rightmost point realizing that depth. If b_*(X) is the critical initial all-live probability, then
```
1−b_*(X) = sigma^k c_k [1 − (k xi_k/3) eta + o(eta)].
```
Finite repair requires strictly more all-live mass than b_*(X) for 0<b≤1; equality still has a repeated root in the infinite limit. The all-clear probability b=0 is a separate deterministic law of degree zero. By the [prime number theorem](https://dlmf.nist.gov/27.2) and partial summation, S_j∼1/[(j−1)X^(j−1)log X] for j>1. Thus the leading clearance-mass tolerance is **c_k/(X log X)^(k/2)** for each fixed k. The first constants are c_2=1, c_3=2, c_4=6; xi_2=0, xi_3=1, xi_4=√3. In degree four, the right-hand minimum becomes shallower even though the Hermite limit has equal depths on both sides.

## Derivation

On degree ≤k polynomials set D=x d/dx. Normalized thinning multiplies coefficient j by (1−j r)/(1−r)^j. All such operators commute and the infinite product starts from (1+x)^k. Its logarithm is
```
− sum_(ell≥2) S_ell (D^ell−D)/ell.
```
After x=−1+sigma z the conjugated D is (-1/sigma+z)d/dz. On this fixed finite-dimensional space, the ell=2 term is −(1/2)d²/dz² + O_k(sigma). The ell=3 term is +(eta/3)d³/dz³ + O_k(eta sigma). The remaining terms have norm O_k(S4/sigma⁴): once X is large, max r_p times the norm of the conjugated D is less than 1/2, so the power-series tail is geometric. Undo the constant sigma^k of the input and exponentiate. The leading derivative operators commute, and exp(−∂²/2)z^k=He_k(z), which proves the formula. No double scaling in k is asserted.

The [Hermite zeros](https://dlmf.nist.gov/18.16#v) and the [derivative/recurrence relations](https://dlmf.nist.gov/18.9) ensure simple, interlacing critical points. At a critical point xi, He_k'''(xi)=−k xi He_k(xi) by differentiating the Hermite equation y''−z y'+ky=0. Perturbing the location contributes only at second order to the extremal value. Since sigma=o(eta), S4/sigma⁴=O(eta²), those values at a shallowest minimum of depth c_k become −c_k+(k xi c_k/3)eta+o(eta). The largest xi among tied minima gives the least depth. For completeness y²+y'^2/k has derivative 2z y'^2/k; hence absolute extremum heights strictly grow outward on the positive half-axis, which identifies the candidate shallowest wells without an exhaustive comparison. Finally the mixed polynomial is (1−b)+bH_X: compare its horizontal level −(1−b)/b with the shallowest negative minimum. This gives the displayed threshold and its strictness.

## Archive connections

- [Capped Fourier envelopes](https://github.com/eliottcassidy2000/math/blob/83529610815b6d7b66d813d3216d19a6d665f387/01-canon/theorems/THM-755-capped-envelope-H-band.md): two different controls become useful on different scales; here the quadratic log term sets the zoom, and the cubic term only resolves the first asymmetry.
- [The quartic signed-duplication margin](https://github.com/eliottcassidy2000/math/blob/c3f620d8f6509f75a59bc0fbc8e28931017287fc/05-knowledge/results/signed_duplication_stability_empty_core_sep06.md): an unrelated Hermite limit has exactly calibrated fourth-order root geometry. The present root-minimum calculation explains which of two competing quartic wells first loses repair.
- [Two-portal Hamilton reset](https://github.com/eliottcassidy2000/math/blob/347537295586f3fd83846405b1afa1c2b85f9a95/05-knowledge/results/closing_arc_order_two_portal_reset_20261130/README.md): it distinguishes a systematic change of the available witnesses from merely reordering them. Here advancing the **start** deletes early operators and changes the repair threshold, whereas reordering the same clean operators has no effect.

This is a count-polynomial result for clean CRT wheels. It does not establish independence of particular sites or a prime-packet conjecture.
