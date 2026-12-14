# Two cuts optimize the aggregate mixed/repeat pruning test

This combines the [mixed-pair cut with a pruning rebate](https://github.com/eliottcassidy2000/abstract-structures/blob/a4d2f872cffd178e4ebc0e5cf74536eb2967d738/abstract-concepts/erdos151-typed-degree-two-pruning-single-cut.md) and [the typed half-slot cut](https://github.com/eliottcassidy2000/math/blob/b3c46d369209eeb1703dacf6495cb07cdc5939ac/research/erdos151_optimal_known_pair_pruning_by_residual_cut_20261214.md). Fix a simple-parent mask and optionally reserve actual same-side supports; run the cuts on residual contacts, never pruning the reserved outsiders. Let V(D) be the residual mixed flow after pruning D, let X(D) be the remaining sum of nonsimple contact capacities, and let R₀ be a fixed upper bound for unreserved nonsimple–nonsimple representatives. The latter bound can use the repeated-pair matching cap. All residual actual prunable contacts must fit the starting residual capacities.

If q is the mixed count and r the remaining nonsimple–nonsimple count, then q≤V(D), r≤R₀ and q+2r≤X(D), so the aggregate upper bound is
```
q+r <= min(V(D)+R₀, floor((X(D)+V(D))/2)).
```
Let B denote the unpruned lower count available to these two types after charging the fixed or bounded simple-only count and any reserved nonsimple representatives. Each exact-two deletion reduces B by precisely one. Therefore the strongest comparison in this particular relaxed aggregate test is
```
B > min(R₀+M, floor(Q/2)),
M = min_D [|D|+V(D)],
Q = min_D [2|D|+X(D)+V(D)].
```
The equality for the optimized bound follows by exchanging the finite minima; integrality commutes with the floor. Compute M by the rebate cut and Q by the half-slot residual flow. A different D may win each side. This is exact optimization of the displayed aggregate bound; it does not reoptimize the assignment of reserved supports or the host model.

**Strict separation in a small chart.** Use two simple sites, three nonsimple sites, simple capacities (1,1), and nonsimple capacities (1,1,3) after reservations. The allowed mixed pairs are a three-edge path on the first four sites; the third nonsimple site has no allowed mixed pair. The sole prunable outsider realizes the middle edge. Take R₀=1. With no pruning, V=2 and X=5, so both aggregate branches have upper bound three. Prune the middle edge: the remaining mixed flow is zero and X=4. Including the unit pruning cost, the half-slot branch still costs three but the mixed-plus-repeat branch costs two. Thus at B=3 the joint comparison succeeds although optimizing the half-slot branch alone cannot. This is abstract ledger data, not a purported host or new order threshold for Erdős #151.
