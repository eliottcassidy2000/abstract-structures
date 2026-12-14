# Keep missed pages in the neighborhood Gram matrix

[Proof and three exact arithmetic checks](https://github.com/eliottcassidy2000/math/blob/13012b5dc87f1fd603d680e4d4b46057553222ec/research/erdos600_order62_cap_one_upper_651_20261214.md).

**Carrier.** An arbitrary 62-vertex cap-one graph (each edge in exactly one triangle). At the two highest remaining edge counts, an incidence budget and local charge collapse force every vertex above degree 20 to have degree 22.

**Mechanism.** On the high vertices, the full-neighborhood Gram matrix is 11I+11J_all−10J−M, where J is induced adjacency and M records missed pages. Each missed page contributes at most two to its row of M. Removing the all-ones direction and testing with centered columns of 6I+J retains the positive square (J−I)². A triangle-free trace calculation beats the remaining missed-page budget. The independent weighted Perron certificate supplies the other 654 cases.

**Outcome.** Unrestricted F₁(62)≤651. The explicit F₂(62)≥648 witness still falls short of strictly separating the two extremal values at this order. This is not the 648 ceiling for small fibers, and not an asymptotic theorem.

**The remaining 651 case.** The [nonedge-supported refinement](https://github.com/eliottcassidy2000/math/blob/8f03be27050c40855ecb38be5d3d755cdf995c03/research/erdos600_order62_651_single_degree_profile_centered_gram_20261214.md) uses actual degree differences in the cubic read and bounds only the centered row inner products that the missed-page matrix can see. It leaves a single necessary degree profile, not a realization or an exclusion.

**Further restriction.** [Pair-degree and error-support proof](https://github.com/eliottcassidy2000/math/blob/c8c6670dc8605a1dca9129b5f783cd135d304cd4/research/erdos600_order62_cap_one_upper_648_pair_budget_20261214.md) excludes 651 as well. Every edge away from the diagonal where the missed-page correction is nonzero is a nonedge of the high graph. Keep that support mark, and use the full-neighborhood codegree to bound the sum of the two induced degrees. Exact degree-histogram checks then give F₁(62)≤648. Any graph attaining 648 has 31–35 degree-22 vertices and no higher degree. The known cap-two graph matches this bound, not a strict gain; 649 would suffice.
