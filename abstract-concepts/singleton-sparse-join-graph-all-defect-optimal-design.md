# Pair masks: the exact all-defect law and the optimal graph at each edge budget

The [hypergraph transfer theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/e50e6baa42ab2fe11dd8d201c51b10c030b16cbc/abstract-concepts/singleton-sparse-join-hypergraph-exact-deficit.md) reduces the worst shortfall to M(a)-a, where a=floor(d/2) at cover defect d. For an installed graph G on r blocks (include singleton masks), write alpha for its independence number and
```
D = max_(S independent) [ |S| - |N(S)| ],
```
with N(S) the open neighborhood and the empty set allowed. Then at every integer a≥0,
```
M(a) = floor(a/2)(r+D) + (a mod 2) alpha.
```
Thus the fractional obstruction D and the integer independence number together determine the entire transfer curve. Moreover, for each edge budget one graph can minimize it **simultaneously for every defect**.

## The integer formula

The defining constraints are 0≤x_i≤a and x_i+x_j≤a on installed edges. For a=2b, take the baseline b at every vertex and nested high sets S_j={i:x_i≥b+j}, j=1,...,b. Each high set is independent, and each vertex in N(S_j) has x_i≤b−j. By layer cake, the total is at most br+sum_j(|S_j|−|N(S_j)|)≤b(r+D). Equality: choose a maximizing independent set T, place 2b on T, zero on N(T), and b elsewhere.

For a=2b+1 the baseline is again b. Put S_0={x_i≥b+1}, then S_j={x_i≥b+1+j}, j=1,...,b. The same bookkeeping gives br+|S_0|+sum_(j≥1)(|S_j|−|N(S_j)|)≤b(r+D)+alpha.

A maximizing independent set T for D extends to some maximum independent set I. To see this, every subset U of N(T) has at least |U| neighbors in T: otherwise deleting its fewer neighbors from T gives a smaller neighborhood by at least |U| and increases the deficiency. Hall's theorem matches N(T) into T. For a maximum independent set I_0, replace I_0∩N[T] by T. The matching sends each discarded vertex of I_0∩N(T) to a distinct vertex of T outside I_0, so the replacement loses no cardinality and remains independent. This gives the required I. Now place 2b+1 on T, zero on N(T), b+1 on I\T, and b elsewhere. Those weights are feasible and sum to b(r+D)+alpha.

This also identifies D=2 alpha_f-r, with alpha_f the fractional independent-set optimum bounded by 1 per vertex and 1 per edge. One way to see it without assuming half-integrality is to take the large-even-a limit of the integer formula: rational vertices scale to integral test points at divisible levels, while the explicit even construction attains the proposed value already at a=2.

## An optimum for every defect at once

Let m be the allowed number of installed pairs. One can add unused pairs without increasing either invariant, so an at-most-m construction can be extended to exactly m.

* If m≤floor(r/2), use m disjoint edges and r−2m isolated blocks. This simultaneously gives the smallest possible alpha=r−m and D=r−2m. The first lower bound holds since deleting at most one chosen endpoint per edge removes all edges, and the second holds since there are at least r−2m isolates.
* If r is odd and m=(r+1)/2, use one three-vertex path and (r−3)/2 disjoint edges. It has alpha=(r+1)/2 and D=1. The alpha bound follows from Turán's theorem on the complement: the minimum edge count to achieve alpha≤(r−1)/2 is (r+3)/2, by balanced clique sizes. For D, isolates already imply D≥1; if there are none, the degree sum r+1 forces one degree-two vertex and all others degree one, exactly the three-vertex path plus matching.
* Otherwise, choose the smallest integer k for which a union of k balanced cliques on r vertices uses at most m edges. By Turán's theorem this minimizes alpha, with value k. All cliques have size at least two since m is already enough to use floor(r/2) such cliques. They give D=0, its smallest possible value. Add extra edges if needed.

Thus unlike a generic higher-uniformity mask hypergraph, the graph setting has two explicit sufficient invariants and a single optimizer shared by all defect budgets. For example on seven blocks with four edges use a three-vertex path plus two disjoint edges: at packing budget a=2 the exact shortfall is 6, while at a=3 it is 9. Adding just one pair lets a triangle replace the path, with D=0 and alpha=3, lowering the corresponding shortfalls to 5 and 7.

The integer formula was checked by exhaustive marks a=0,...,5 on every labelled graph with up to five vertices (6,594 cases). These are shortfalls for individual repeatable covers, not optimal cover costs on particular banks or a fixed Rule 30 phase decoder.
