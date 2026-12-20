# Curved common-tail dominance for CRT branch comparison

**Carrier.** The {1,2,4} signed prime-factor products of the fixed-carrier Gilbreath CRT crossover, together with the budget and a named cutoff. See the [full proof and replay](https://github.com/eliottcassidy2000/math/blob/a908978edce69ea34efd24d3e81dd1315131a6fa/research/fermat-gilbreath-crt-two-endpoint-branch-dominance.md).

**Operation.** Compare two finite prefixes at the *same total mass*: pad the lighter prefix by diffuse mass and transplant the heavier prefix's suffix beyond the common cutoff. The normalized suffix ratios R=T₂/T₁ and H=T₄/T₁ obey 3R−2≤H≤R³. A fractional atom hits the line at fixed R>2/3; a diffuse tail hits the cubic there. Minimize the score difference on the lower line if its H coefficient is positive, and on the upper cubic if it is negative. Both lower envelopes in R are concave (including affine), so two interval endpoints suffice.

**Difference from the [linear continuation cone](https://github.com/eliottcassidy2000/abstract-structures/blob/48d759e7f3e0f1823418f8a710fc9f5037192011/abstract-concepts/gilbreath-crt-common-tail-continuation-cone.md).** The triangle uses H≤R. The stronger upper wall H≤R³ can certify comparisons after a tail-budget interval is supplied, even when no linear triangle check succeeds. For instance the coefficient-level comparison 0.78−H is positive on R∈[0.85,0.9] with the cubic wall and not on the corresponding triangular window. This is an illustration of the cone difference, not an actual roster pair. Padding also permits unequal prefix masses; it uses the earlier theorem eliminating diffuse mass at an optimum.

**Failure test.** One equal empty-suffix score says little: (a,b,c)=(2,1,−1) gives a−bR+cH=0 at the empty suffix and is strictly positive for every nonempty suffix. A negative endpoint in the relaxed wedge only invalidates the certificate; its fractional tail may not exist at the prescribed prime budget.

**Next test.** Use common-tail comparison and certified rational score-cap intervals together, and track real roster pairs left incomparable. No general tie algorithm or actual-prime adjacency bound follows.
