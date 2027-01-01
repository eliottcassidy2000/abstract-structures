# Keep arbitrarily many exact polynomial moments at the near-log² Landau threshold

Use the [all-cutoffs construction and lower bound](https://github.com/eliottcassidy2000/abstract-structures/commit/4628979749078c3182a27434da35e0fcefd98751), on the hypotheses of the [paired Poisson identity in XX](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L915-L1000), rank positive. We now allow a few **synthetic** sites per packet, still in the original hull. Every packet on shell s can preserve, **exactly and with positive integer multiplicities**, every power sum through d=d(s)→∞. The total retained sites through T are O(log²(T) f(log₂ T)) for any prescribed nondecreasing f≥1 tending to infinity. Every fixed Landau frequency still has o(T) error at all cutoffs. This is an existence statement, not finite-precision zero recovery.

## Why not repair the fractional residual in isolation?

For first moments, after convex reduction with the centroid as an extra coordinate, one may replace the fractional pieces of the weights by their centroid repeated an integer number of times. Through second moments this fails already for residual mass one split equally at 0 and 1: a single copy cannot have variance 1/4. The repair below uses actual interior mass **before** rounding.

## Protected interior groups

Write R=2^s, choose d=max(1,floor(min(log(s+1),√f(s)))) and take s d equal intervals in (R,2R], normalizing each separately to [0,1]. Finitely many initial shells can be kept as is. At the d anchors u_i=i/(d+1), 1≤i≤d, reserve K=ceil(R^(1/4)) actual copies each at normalized distance ≤R^(−1/2) from its anchor. These groups exist for all large s. Indeed every physical interval of length W=R^(1/2)/(s d) in this shell has ≫W s ordinates: integrate the source's fixed positive Poisson kernel sum over the middle half. The omitted outside ordinates cost O(s/W) pointwise by summing unit-window bounds against inverse-square tails, the full sum is ≫s, and each ordinate integrates to at most π. This also puts original sites strictly outside the two extreme anchor neighborhoods on both sides.

Compress the nonreserved points by convex dependence elimination, with the d normalized powers and d complex frequencies log m (2≤m≤d+1). At most 3d+1 original sites suffice with nonnegative real weights. Round to integers preserving mass, with each weight changing by less than one. Each power error and frequency error has absolute value ≤3d+1.

## Exactly d moving locations

Replace each reserved group by K copies at a common unknown y_i. Put F_j(y)=Σ_i y_i^j, 1≤j≤d. To repair all normalized power sums we need F(y)=F(u)+e, where

    ‖e‖∞ ≤ d² R^(−1/2) + (3d+1)/K.

Indeed the first term bounds the normalized original group displacements by the mean value theorem, the second the divided rounding error. J=DF(u) is the Vandermonde matrix with rows multiplied by j. Its inverse has infinity norm ≤ M=[2(d+1)]^d: the coefficients of each Lagrange cardinal polynomial have absolute sum ≤2^(d−1)(d+1)^(d−1), and dividing by j cannot increase that bound.

On the closed infinity ball of radius r=R^(−1/8) about u, the map

    y ↦ y + J⁻¹ (F(u)+e−F(y))

has Lipschitz constant ≤M d³ r=o(1) by differentiating the power sums. Its center displacement is ≤M‖e‖∞=o(r) since M=R^o(1). It therefore maps that ball into itself and has a fixed point. All y_i stay strictly in the original hull. Equality of normalized moments and mass implies equality of physical moments by the binomial theorem. The K copies in each group remain integer multiplicities.

## Accounting

This uses ≤4d+1 distinct sites per packet. A completed packet now costs ≤3d+1+2Kd per included complex frequency, independent of the enormous physical distance the reserved copies might move. The shell total is O(s d² K)=o(R), summable up to the current shell with o(R) cumulative error. One cut packet costs O(R/d) by mass. The same all-cutoffs proof and lower bound apply. Moments match on **complete packets**, not arbitrary partial packets. The argument deliberately spends a vanishing fraction of the total mass on the movable groups, rather than asserting that arbitrary fractional positive quadratures can be rounded exactly.
