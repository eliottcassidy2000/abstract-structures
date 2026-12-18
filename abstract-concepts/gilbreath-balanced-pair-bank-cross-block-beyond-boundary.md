# Cross blocks beyond the first balanced pair-XOR boundary

In [Hadamard’s first extra omission](https://github.com/eliottcassidy2000/math/blob/27317b98f27e3fba41959c8e58432e44c7166c49/research/gilbreath-pair-xor-balanced-first-extra-omission.md), two even shores of size s have cut demand 4s−4−r with r=s−1. At r=s+j, the next exact results are:

- j=0: the maximum omission count is s²/2+2 for every even s≥6 (also s=2).
- every odd j≥1 with s≥3j+5 (and s≥10): it is s(s+j)/2+j+2.
- every even j≥2 with s≥3j+4: it is s(s+j)/2+j+2.

The cut demand is an integer distance; correcting e lies and h flagged erasures requires demand at least 2e+h+1. We use only the fixed distinct-pair model, not repeated queries.

## Upper bound and equality constraints

Let the omitted graph have maximum degrees a,b on the shores, and put t=a+b−r. Mixed two-site cuts imply t≤2. If t≤0, there are at most sr/2 omitted edges. If t>0, as in the [two-maxima exception bound](https://github.com/eliottcassidy2000/abstract-structures/blob/2b73948e940baf722de52973303082e759b0a771/abstract-concepts/gilbreath-pair-xor-balanced-even-dense-fault-band.md), vertices on the first shore above degree r−b must be neighbors of a fixed maximum-degree vertex on the other shore. There are at most b such exceptions, each worth at most t above the baseline a−t; similarly at most a on the other shore. The total degree is ≤sr+t(j+t), whose largest value for t=0,1,2 is sr+2(j+2).

If this last upper bound is attained, t=2 and each shore has exactly b or a exceptions, all at maximum degree; all other vertices are at the baseline. The high vertices form the full cross block K_(b,a) and are saturated there. The first leftover shore has s−b vertices of degree a−2, and the other s−a vertices of degree b−2. Even after filling each leftover shore with a clique, each leftover vertex needs j+1 cross neighbors. To force equality of cross degrees on the two leftovers requires a little more: within-shore cliques need not actually be full. Let the leftover internal missing-edge counts be L_A,L_B. The two cross-degree requirements differ by (a−b)(j+1)+2(L_A−L_B). This suggests deliberately punching a hole in a leftover clique rather than insisting both cliques be full.

## Constructions and the j=1 refinement

For even j use a=b=(s+j+2)/2. Delete the complete high cross block, two leftover cliques, and a (j+1)-regular bipartite graph between the equally sized leftovers. There is room for the regular graph because (s−j−2)/2≥j+1. The leftover degree is exactly high degree minus 2; it follows that every mixed two-site cut meets its demand. For larger mixed cuts, take the smaller side of size k in [4,s] and use the retained lower bound k(2s−k−(s+j+2)/2). At k=4 and k=s it suffices under s≥3j+4 for even j≥2 and under s≥8 for j=0. For j=0, the same construction is independently checked at s=2,6.

For odd j set high block sizes b=(s+j+1)/2 and a=b+1, so the first leftover shore has m+1 vertices and the second has m=(s−j−3)/2. Write k=j+1, which is even. Start with an ordinary k-regular bipartite circulant between m vertices in each leftover shore (any k distinct cyclic shifts); adjoin the extra first-shore vertex using k edges to distinct second-shore vertices. This gives all first-shore vertices cross degree k, and all second-shore vertices cross degree k except precisely k vertices with degree k+1. Fill the leftovers internally with cliques, then **remove a perfect matching on those k marked vertices from the second clique**. Each marked vertex trades one internal edge for one cross edge, leaving exactly the required total degree. The circulant exists since m≥k. Both high degrees and both low degrees are exactly the values needed for equality in the upper bound and all mixed two-site cuts.

The maximum omitted degree is a=(s+j+3)/2. The larger cuts have lower bound q(2s−q−a) on the smaller side q∈[4,s]. At q=4 the excess over the demand is 3s−j−18; at q=s it is s(s−j−9)/2+4+j. Both are nonnegative in the asserted range. Concavity handles all intermediate q. At j=1 this gives s(s+1)/2+3 for every even s≥10. A path without the two additional edges and without the removed internal edge gives s(s+1)/2+2 as an explicit attainable count for s=4,6,8; optimality of those small counts is not asserted here.

The finite s=6 and s=2 check for j=0 is reproducible in a few lines: build the balanced high block and the two low cliques plus matching, and for each bit mask S<2^(2s−1) with odd intersection on both shores take |S|(2s−|S|) minus the number of omitted edges with differing endpoint bits. The minima at s=2,6 are 2,14.

The [positive Ferrers cut capacity](https://github.com/eliottcassidy2000/math/blob/a35e93704fb0b1b87624e640805ed55b4bd753ec/research/determinant-cover-positive-ferrers-read-semigroup.md) suggests budgeting leftover margins, the [Moore marked-partition charge](https://github.com/eliottcassidy2000/math/blob/1c57c70210b839d62119fe159971ed117902d7a7/research/moore-57-52-pin-exact-marked-partition-charges.md) explains why an aggregate upper bound alone is not a construction, and the [Petersen–Heawood perimeter study](https://github.com/eliottcassidy2000/math/blob/main/research/gauss-heawood-petersen-perimeter-distance.md) supplies a separate graph-distance comparison where it is likewise crucial to identify the physical fault unit.
