# Square Kneser guard inverse and nonnegative deficit prices

ID: `erdos25.square-omission-deficit-inverse`. **Proved finite fractional price.**

On k+r prime slots, index each k-row by its complementary r-set. The guard incidence matrix is the disjointness matrix on r-sets. First average given guard marginals over r-sets containing each smaller S; then invert by inclusion–exclusion on the specified omitted set. This is a left inverse of a square matrix, so the returned row prices are unique. It includes Shannon's Petersen example at (k,r)=(3,2).

The candidate cap 1/(k+r−1) makes the rescaled deficits nonnegative with total one. For product-weight marginals the beta integral separates the number of deficit coordinates inside the omitted set from the alternating sums of those outside. The outside elementary symmetric sums decrease, so the truncated alternating sums are nonnegative. Thus the cap is sufficient on this square packet for every width, including triple guards on seven-slot packets of four-prime rows.

**Limits.** The [growing-packet integral threshold](erdos25-growing-packets-integral-turan-threshold.md) concerns a different problem. This inverse does not give positivity for supports larger than k+r, nor the logarithmic density in #25.

[Proof and 8,576 exact marginal checks](https://github.com/eliottcassidy2000/math/commit/08b9ac6d2456dddb2d0c700984fd971f1107e4bb)
