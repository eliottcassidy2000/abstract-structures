# Optimal sparse tapered-probe banks at every fixed fault distance

The [one- and two-erasure sparse designs](https://github.com/eliottcassidy2000/math/blob/fef873058be061c7860b031d01bccde6b36e69e7/research/hardy-littlewood-sparse-directed-window-fault-optima.md) extend to every fixed distance. For the same model (distinct log marks, at most one directed channel per unordered pair), the **exact minimum channel count is ceil(dn/2)** for d≥4 under the following sufficient size conditions:

- n≥3d if either n is even or d is even;
- n≥4d+1 if n and d are both odd.

This protects every coordinate after up to d−1 channel deletions. Equivalently it handles t wrong channels and e erasures provided 2t+e<d, in the same zero-model test. The thresholds above need not be best possible. Directions work for arbitrary locations of the distinct log marks.

## Even degree or even order

Use the graph on cyclic vertex labels 0,…,n−1 with edges at circular steps 1,…,floor(d/2), and also antipodal edges when d is odd (then n is even). The conditions ensure these are distinct and give degree d. The graph is connected and vertex transitive, so its edge connectivity is d. Here is a short proof of the last fact. Write λ for the minimum edge cut size and choose a smallest side S among all minimum cuts; |S|≤n/2. Any translate intersecting S without equaling it has proper union with S, since both sets have size |S| and intersect. Cut submodularity implies its intersection with S also attains λ, contradicting minimal size. Thus translates of S are disjoint or equal. If x,y∈S, an automorphism sending x to y must send S to itself. So the subgraph induced on S is regular and each vertex of S has the same external degree r≥1. It follows that λ=|S|r≥(|S|−1)+r≥d. Isolating a vertex gives the reverse bound.

The graph has d vertex-disjoint triangles on the triples (0,1,2), (3,4,5), …, (3d−3,3d−2,3d−1), since steps 1 and 2 are available. Orient each triangle cyclically. Orient other edges arbitrarily. A directed cycle gives a nonunit taper product (all its traversed lengths have the same sign) at any spacings. Deleting d−1 edges leaves the receiver graph connected and leaves at least one directed triangle intact. Its nonunit gain detects all coordinates by the [cycle criterion](https://github.com/eliottcassidy2000/math/blob/82a969567b4d71ef71f0c100e11e45d4ca60bf07/research/hardy-littlewood-directed-window-holonomy-tournament.md).

## Odd degree, odd order

Start with the same even-order graph on n−1 vertices. The first 3d positions support the protected triangles; at least d spare positions remain in sequence. Select (d−1)/2 pairwise vertex-disjoint step-one edges on the first d−1 of those spare positions. Replace every selected edge ab by the path a−w−b through the **same** new vertex w, and put one extra edge from w to the last spare position. No duplicate edge arises; each old edge not replaced survives; w has degree d. If both sides of a cut contain an old vertex, replacing edges by paths cannot lower the number of crossings, regardless of the location of w. Otherwise the only nontrivial cut isolates w, with d edges. The d protected triangles are unchanged. The total number of channels increased by (d+1)/2, giving ceil(dn/2).

For both cases the matching lower bound follows because any named vertex of degree less than d can be isolated by fewer than d deletions. The bank separates edge connectivity (which propagates the marked test) from a collection of orientation-sensitive cycle witnesses (which anchors it). This proves a sharp channel cost in the sparse combinatorial test, not a bound on the weighted sums over actual twin primes.
