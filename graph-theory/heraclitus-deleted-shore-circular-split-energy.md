# Deleted-shore circular split energy

Aliases: marked gap kernel, Kalmanson split bank, fixed-spine unequal bipartite book coloring.

**Carrier:** even/odd complete bipartite chords on Z_(2m), grouped into odd-sum parallel classes. Remove one vertex 0 on even shore. The remaining crossing kernel is W_ij=w(j−i)−min(2i,2(j−i)−1)−min(2(m−1−j),2(j−i)−1) for i<j and w(d)=2d(m−d)−m.

**Preserves:** all disjoint-gap mixed differences nonnegative; W decomposes exactly into circular split cut metrics with those coefficients divided by 2. Only singleton coefficients may be negative; balanced coloring makes singleton cut contribution constant. In a nontrivial interval of length l with x sites from page of size k, cross-page cost is kl+(m−2k−2l)x+2x². Named interval discrepancy survives loss of circulant symmetry.

**Forgets:** optimum for arbitrary chord colors, spine reorderings, and fixed missing-label patterns beyond the one-deletion formula. Finite counterexample to naive Zarankiewicz equality at fixed spine: 6×7 minimum 55 instead of 54 under whole-class coloring. This is not a counterexample to ordinary crossings.

**Transfer:** averaging independent uniform surviving shore subsets sizes a,b multiplies original objective by a(a−1)b(b−1)/(m²(m−1)²). Thus Euclid's original balanced optimum solves the fixed-partition expected-deletion problem for all m, not the joint fixed deletion optimization.

**Proof:** [S29 explicit noncirculant kernel](https://github.com/eliottcassidy2000/each-problem/commit/e15065e80867a087651d579900825e831ec8b891), [Euclid's original class optimum](https://github.com/eliottcassidy2000/each-problem/commit/f13cc53df5d7a8f50725af32c43b531c64a3396c). 262,140 exact finite colorings; general Kalmanson split identity proved. Next: fixed-spine all-size optimum and same-wall signed second differences.
