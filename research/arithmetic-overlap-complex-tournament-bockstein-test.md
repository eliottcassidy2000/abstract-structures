# A six-chart test for arithmetic gluing: a sign overlap with no integral lift

The March [uniform-hypergraph enumerator](https://github.com/eliottcassidy2000/math/commit/d917f1ee3775eb9ab1f74876f2e992a13a10afb3) and [connected-component recursion](https://github.com/eliottcassidy2000/math/commit/b7d648bc10d6f4d5172a15f033797a18747524fc) keep actual subsets, not merely their pairwise shadow. The July [blocker handoff hypergraph](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2305-canonical-blocker-word-handoff-hypergraph.md) exposed a related problem: equality of owner labels does not guarantee that the two handoff edges share a witness. The [Project 11 tagged-relation example](https://github.com/eliottcassidy2000/math/blob/main/research/project11-coefficient-safe-mark-sharing-is-hypergraph-coloring.md) shows that two allowed identifications need not remain allowed when composed. Here is a small integral test that joins these ideas and distinguishes support from transport.

## The fixture

Take six ordered charts with all 15 pair overlaps. Keep just the ten triple overlaps
```
123 124 135 146 156 236 245 256 345 346.
```
With the index order providing the baseline tournament, reverse the edges
```
25 26 34 36 45.
```
This records a binary edge cochain c, relative to the baseline, not a claim about which directed triangles are cyclic. A triangle tests the XOR of its three comparison changes. All ten actual tests pass. Switching a vertex adds a coboundary; because every edge from vertex 1 is unmarked, no nontrivial normalized coboundary could give this pattern. Allowing all 20 triples would reject the same edge pattern; for example 125 fails. Erasing the ten actual triple marks makes these two situations have identical data.

Now try to lift the binary changes to additive overlap weights modulo 4, with oriented comparison `c(j,k) − c(i,k) + c(i,j)` on an ordered triple. With the 0/1 integer lifts, this expression is zero except at 345, where it is 2. Every edge of the ten selected faces belongs to exactly two of them. Thus their sum is a mod-2 cycle, and adding any even correction to the edge weights changes the sum of half-defects by zero modulo 2. The half-defect here has odd sum. No mod-4 lift exists, hence no integral lift exists. Equivalently, the Bockstein of this sign class pairs to 1 with the mod-2 fundamental cycle. The fixture is the six-vertex triangulation of the real projective plane, but the calculation needs no identification of the surface.

This is a test of **additive lifts compatible with the reduction map**, not a claim that sign-valued multiplicative transport cannot lift: the units ±1 can already realize the sign chart. The desired lift and its coefficient object must be part of the definition.

## A candidate interface and a local arithmetic realization

Keep a marked overlap diagram: for each *actual* nonempty overlap retain its coefficient object and the maps to further overlaps, with composition on named triples. Keep the integral comparison complex, its reduction maps, and its connecting classes. A tournament can name which direction a pair comparison is read; it cannot supply the triple tests, the coefficient objects, or the lifting data.

There is a literal arithmetic overlap on which to test this interface, not only a binary analogy. In the [higher torsion chart calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74dbb949066dbb12eb88f1455ac0fe588377192b/research/project03-higher-torsion-overlap-weighted-logarithmic-frames.md), the two subrings in the T and scaled-logarithmic charts meet in exactly
```
Z_p[[T]] ∩ Z_p[[p^(r−1) log(1+T)]] = Z_p[[(1+T)^(p^r)−1]].
```
The leading grade j costs exactly p^j in the scaled chart, or p^(rj) in the unscaled logarithmic chart. Thus one genuine overlap object has a prescribed integral lattice and a sharp, grade-by-grade lift budget; it is not just a pass/fail edge. A next arithmetic test is to compose these comparison maps with a third *independent* chart and compute the resulting connecting map, rather than reusing the same two charts under three names. This is a candidate interface and an exact local test, not an identification of Levent's definition or construction of the global section estimate over Spec(Z).
