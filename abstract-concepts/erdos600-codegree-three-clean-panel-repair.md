# Erdős #600: a clean codegree-three panel pays for a cap-two repair

Begin with the atlas's [fixed-core witness test](./erdos600-three-page-sunflower-witness-kernel.md), Weil’s [constant-codegree commutator benchmark](https://github.com/eliottcassidy2000/math/blob/9c8d04be2ddc7d65dc053576c680ef0e49c38a6f/research/erdos600_constant_codegree_exception_commutator_20261213.md) and [bounded endpoint cover](https://github.com/eliottcassidy2000/math/commit/d0e43de4620c889ce7f917c2479e98a921848d73). The spectral divisor bound in that benchmark vanishes at μ=3. An edit argument still works, even with distance-two holes, varying vertex degrees, and no spectral hypothesis.

A one-page graph has exactly one triangle on every edge. Write g=F_2^{cap}(n)−e(G), where F_2^{cap} is the cap-two maximum on n vertices, with at least one page required on each edge. The [original #600](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean) asks for the gap between consecutive caps, starting at this case.

## One paid triangle, a bounded-conflict panel

Let x,b,c be an old triangle, A=N(x)−{b,c}, B=N(b)−{x,c}. They are disjoint: a vertex adjacent to two corners would give an old edge a second page. For v∈B, the original nonedge xv has exactly 1+d_A(v) witnesses, with b the named witness. Define B_2={v∈B:d_A(v)=2} and let D be the maximum number of B_2-neighbors of any vertex in A. If B_2 is nonempty, then

    g ≥ ceil(|B_2|/(2D))−3.

Delete the three central edges, paying precisely three and uncovering no surviving old edge. For each v∈B_2, xv now has exactly two old witnesses, both in A. Conflict arises either if two chosen vertices share a witness (two extra pages on an old x–A edge), or if they are adjacent (forming a new triangle involving two inserted edges). Every vertex of B induces at most one old adjacency within B, since N(b) induces a matching, and each of the two witnesses can be shared with at most D−1 other candidates. Thus the conflict graph has maximum degree at most 2D−1. A greedy independent set has size at least ceil(|B_2|/(2D)). Simultaneous insertion of its spokes uses two pages on each new edge and adds at most one page to each old edge; no triangle has two inserted edges. This proves the bound.

In particular, suppose every positive codegree on nonedges outside a marked exceptional set S is three. Whenever x,b,c and their neighbors avoid S, every vertex of A and B has degree exactly two across the panel. Thus

    g ≥ ceil((d(b)−2)/4)−3.

This applies to the strongly regular μ=3 benchmark without needing to classify or assume existence of the (115,18,1,3) parameter set. On any such putative graph the repair would gain at least one edge; on any growing-degree sequence of such clean triangles, it gives a diverging gain. The degree-six Petersen-line-complement benchmark is outside the useful range of this coarse constant, so this proof does not replace the exact finite repair census.

## What survives in the actual bounded-gap reduction

The actual endpoint-cover reduction gives 0 or ≥3 common neighbors, not 0 or exactly 3. In that regime an untouched panel has minimum cross-degree two, but B_2 may be small and witnesses may have large load D. The local inequality supplies a test: with clean panels and bounded gap, either most available spokes have more than two residual witnesses or the eligible ones concentrate on high-load A-vertices. It does not show which possibility is forced in extremizers, does not resolve #600, and is independent of the above-Mantel degree–book equality classification.

## One-sided clearance and independent replay

[Hardy's independent proof](https://github.com/eliottcassidy2000/math/commit/0704eaea09a08fb2eb77f66d7015bea72407439f) needs only x and its neighborhood to avoid the exceptional endpoint set X. The donor neighborhood can meet X: drop those candidate endpoints at a cost of at most |X|. Since the witnesses themselves are outside X, all pairwise witness caps remain valid. Hence d(b)≤4g+|X|+14, and the actual one-page-to-two-page edit has been independently replayed on 54,360 marked cases. Both analyses leave the larger-codegree remainder open.


**Stacking three panels.** Route x₀→A₁, x₁→A₂, x₂→A₀. Each panel then charges a different center-star and a different unordered outer-panel pair, and different panels' new edges have no common endpoint. Thus all three independent sets add their gains while paying for the central triangle just once. In the clean regular degree-18 benchmark the net guarantee rises from two to nine; in the fifteen-site Kneser host each conflict graph is C₄ and the same move gains three. [Proof and clearance criterion](https://github.com/eliottcassidy2000/math/blob/d0b684c4a70ee81e446fd320dfb288bec6b4a924/research/erdos600-cyclic-three-panel-clean-repair.md).