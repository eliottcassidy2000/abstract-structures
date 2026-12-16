# Every 399-coclique completes uniquely; the edge-rooted independence bound is 397

Start from the [reciprocal spreads and 57-for-57 trade](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_midpoint_20261125/MIDPOINT-MOORE-PARITY.md), the [conditional Moore two-set spectral atlas](moore57-two-set-spectrum-and-51-pin-overlap-profile.md), and [Dalfó's survey and edge-rooted distance partition](https://doi.org/10.1016/j.laa.2018.12.035). Existence of the degree-57 Moore graph remains open. The following statements apply to any such graph, without assumptions on its automorphisms, on a particular construction, or on the existence of a maximum-size coclique.

## 399: the signed contact defect cannot be negative

Let G be an srg(3250,57,0,1), S independent of size 399, C=V(G)\S, and B the adjacency matrix induced by C. For v∈C write t_v=|N(v)∩S| and x_v=8−t_v. The Moore identity A²+A=56I+J gives

    sum_C t = 57·399,
    sum_C t(t−1) = 399·398,
    B t = 399·1 − t,
    B 1 = 57·1 − t.

Hence

    sum_C x = 65,       sum_C x(x−1)=56,        B x = 1 + 7x.

Let D={v:x_v<0}, put y_v=−x_v≥1 on D, and let B_D be its adjacency matrix. Every negative site costs at least two units of the nonnegative integer budget x(x−1), so |D|≤28. But on D the nonnegative x outside D can only increase Bx, so B_D y≥7y−1≥6y. Thus B_D² y≥36y. In any graph with girth at least five, the row sum of the square of its adjacency at a vertex v is ∑_(u∈N(v)) deg(u)≤n−1: apart from the backtracking returns to v, the two-step neighbors are all distinct and disjoint from its neighbors. Take a vertex with maximum y_v. Its row gives 36≤|D|−1≤27, impossible. Therefore x≥0 everywhere.

At any vertex s∈S the Moore identity says the sum of x over its neighbors is 57·8−(56+399)=1. So if t_v>0 then x_v∈{0,1}. The only other possibility is t_v=0, x_v=8. The budget 56 forces exactly one such v, and adding it completes S to size 400. Equivalently the contact counts in C are one 0, exactly 57 sevens, and 2793 eights. This derives a named completion, not merely a Hoffman upper bound.

The same argument with a deficit c from 400 gives ∑x(x−1)=c(c+55) and Bx=c·1+7x. For c=1 the negative set is too small; for c=2 this particular comparison alone no longer rules it out.

## 398 and 397, and the edge grid

For any independent set of size 400 the same defect budget is zero; every outside vertex has exactly eight neighbors in it (since each x is 0 or1 and the sum is zero). Also, two different size-400 independent sets meet in at most 343 vertices: on their symmetric differences, each shore has eight neighbors at every vertex across the split, and any vertex reaches 8·7 different vertices on its own shore by the two-step routes. The shore must therefore have size at least 57. This recovers the archived plane-trade bound.

Now take S of size 398. If some vertex a has no neighbor in S, add it and use the 399 theorem. This gives a size-400 completion, unique by the intersection bound. No other vertex can have no neighbor in S: outside that size-400 set it would have at most two neighbors in the completed set, not eight. Thus every 398-set either dominates the rest of the graph or has exactly two missed vertices, both nonadjacent, completing it.

In particular, **the common nonneighbor grid of any edge has independence number at most 397**. An independent 398-set in the grid of uv would miss both adjacent endpoints, contradicting the last classification. This tightens the prior 398 edge-grid screen, with no spectral optimization and no assumption that a size-400 set actually exists. No assertion is made that 397 is attained.

For S of size 397 the missed vertices are either a clique of size at most two, or exactly three independent vertices completing S. Indeed any missed nonedge can be added and then extended by the 399 theorem. The eight-contact law rules out any vertex missed by S outside this completion. In particular an independent 397-set in the grid of uv must miss exactly u and v.

## Another integer veto: an intersection of 342 is impossible

If two 400-sets intersect in 342, the two difference shores have size 58. Their 58-by-58 bipartite incidence matrix M is 8-regular on both sides and has no repeated common neighbor. Every point meets 56 of the 57 other points in exactly one column. The missed pairs form a perfect matching with matrix P, so

    MMᵀ = 7I + J − P.

Its eigenvalues are 64 on constants, 6 on the other 28 swap-even directions, and 8 on the 29 swap-odd directions. The determinant 64·6^28·8^29 has 2-adic valuation 121, odd, and cannot equal the square of the integer det M. Thus the trade may have the known equality size 57, but size 58 is ruled out. This is distinct from proving or disproving the plane trade or the graph itself.
