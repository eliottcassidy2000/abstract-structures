# Near-maximum distance: exact singleton deletion when proper gates are retained

This extends [the deepest dyadic sibling criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6b3227a53d503096d86720502713d2026706dac/sources/hardy-project03-near-max-height-unique-deep-dyadic.md) and [the full projective distance formula](https://github.com/eliottcassidy2000/abstract-structures/blob/ce7156c1ff51de40098729c98db636c32038fa2e/research/project03-projective-gate-erasure-and-full-distance-laws.md). Keep every proper cylinder product, but allow deletion of any full-modulus singleton probes. The target is distance D−1, one below full-bank maximum D.

For the factors of depth k_i let D=2Π_i(k_i+1)/(1+K), K=max k_i. Let I be the factors at depth K and let b_i denote a bottom sibling group size there (p_i for K≥2, p_i+1 for K=1). If the total number of rays is N_ray, the sharp number of deletable singleton probes is
```
N_ray / max_(i in I) b_i.
```
The bound is attained simultaneously in every sibling block. Thus the optimal thinning fraction is priced by the largest branching among equally deepest coordinates, not by the smallest prime of the modulus.

**Graph mechanism.** Each state has exactly T=Π_i(k_i+1) positive probes in the full bank. If two states differ in a coordinate, their common positive probes have at most k_i choices in that coordinate rather than k_i+1, with equality exactly when they are siblings there. If they differ in more than one coordinate, the combined reduction is strictly greater than the smallest possible one-factor reduction. So the full-bank distance-D graph has edges only for changes within a sibling group in exactly one deepest coordinate. Its components are products of complete graphs on sizes b_i, one component for each choice of the shallow leaves and deepest parents. Every distance is even before singleton deletion, so a pair at distance>D can lose two and still meet D−1. A distance-D pair must not lose both endpoints. Thus the deleted rays must form an independent set in each product.

**Sharp independence.** Fix all coordinates except a largest factor. Each resulting coordinate line is a clique of size b_max, giving at most one deletion, and the lines partition a component. For equality, label each coordinate by integers 0,…,b_i−1 and delete the states whose label sum is zero modulo b_max. Each largest-coordinate line has exactly one such state, and changing any one coordinate changes the residue by a nonzero amount modulo b_max. Therefore the deletion sets are independent and achieve the bound.

**Exactly two equally deepest factors.** In each block the maximum deletion sets are maximum matchings on the complete rectangular bipartite graph K_(b_1,b_2): at most one deleted point in each row and column. There are b_max!/(b_max−b_min)! choices per block, independent across blocks. This clarifies the distinction between the rare unavailable marks in a height cutoff and the complete family of legal omissions at full height.

The result optimizes only singleton thinning with *all proper gates retained*. It is not a lower bound on the smallest unrestricted fixed bank at that distance, and it does not identify the specific Lean ray.
