# Heawood hexagon measurements: exact integral loss and optimal repair

The [first-handle argument](https://github.com/eliottcassidy2000/abstract-structures/blob/6794e8ed06cba2b30fe735961a6fc55561e8d455/research/parity-holder-first-handle-heawood-rigidity.md) recovers the 21 flag lengths from the 28 hexagon perimeters over the rationals and identifies the odd-characteristic ranks. Here is the full integer statement, with exact named-edge calibration costs. This is about the finite geometric model, not deterministic Hardy–Littlewood cancellation.

## The measurement lattice

Write H for the unsigned 28-by-21 hexagon-incidence matrix. Its integer row lattice is exactly
```
L = { y in Z^E : sum of y on the edges at each vertex is even,
                 and sum over all edges is 0 mod 6 }.
```
In particular its nonzero Smith factors are eight 1s, twelve 2s and one 6. The arithmetic obstruction group is (Z/2)^13 ⊕ Z/3. There is no extra mod-4 obstruction.

For proof, write H=BD. A row of B is the edge indicator of a noncollinear triangle on the Fano points; D sends each point-pair to the sum of its two flag coordinates on the unique joining line. To see that B integrally spans *all* triangle indicators, take the alternating sum of the eight triangles obtained by making one choice from each pair (1,4), (2,5), (3,7), with Fano points the nonzero binary triples encoded by 1,…,7. This sum vanishes edge by edge. The only collinear triangle in the sum is (1,2,3), since collinearity is XOR zero. Invertible binary linear changes of coordinates move that line to every line.

On K7, the full triangle lattice consists precisely of edge vectors with every vertex sum even and total divisible by 3. Indeed, two triangles minus two triangles on four vertices give twice the difference of any two disjoint edges. The graph joining disjoint edges of K7 is connected, so twice every edge difference is available. Subtract a sum of triangles to eliminate the binary cycle part of an admissible vector (triangles generate the binary cycle space); then reduce the remaining even vector, modulo double differences, to one edge. Its coefficient is divisible by 6. Twice any triangle, reduced by double differences, yields six times that edge. Thus the index of the triangle lattice is 2^6·3.

After reordering, D consists of seven separate 3-by-3 pair-sum blocks of determinant ±2. Consequently the index of the hexagon lattice is 2^13·3. The displayed necessary constraints have exactly this index: parity at 14 vertices has rank 13 on a connected graph, even vertex sums imply even total on this bipartite graph (sum over one shore), and reduction of the total mod 3 is onto on the parity-constrained lattice via twice a single edge. Inclusion and the equal indices finish the proof. The mod-2 row span is therefore the whole eight-dimensional cycle space, not just the six-dimensional space of torus face boundaries.

## Optimal physical calibration

Modulo 2, two assignments give the same 28 readings exactly when their difference is a cut (vertex coboundary). Given exact hexagon measurements, extra flag measurements on a set S eliminate the ambiguity iff (V,S) is connected: a cut vanishes on S iff its vertex indicator is constant on each S-component. Modulo 3 the ambiguity is precisely one uniform shift, fixed by any one flag. Hence a spanning tree supplies the optimal 13 flag reads for full rank over every prime (and an integral left inverse). The same criterion also characterizes repair by arbitrary flag subsets.

If the hexagon parity reads are trusted and one additional physical flag read may be erased, the calibration graph must remain connected after deleting any one of its edges. The optimum rises to 14: every vertex needs degree at least two, and the following Hamilton cycle attains this (L0,…,L6 are 123,145,167,246,257,347,356 in order):
```
1–L0–2–L3–4–L1–5–L4–7–L5–3–L6–6–L2–1.
```

For one wrong extra parity read, correcting all possible errors requires the cut code on (V,S) to have distance at least three. This forces all 21 flags, since every vertex has degree three in Heawood. They suffice: in a cubic bipartite graph a cut of size one violates the shore-degree balance; a cut of size two forces equal shore sizes on each side. Its smaller side would then have 2, 4 or 6 vertices. To leave just two cut edges these sizes require 2, 5 or 8 internal edges respectively, impossible by simplicity, bipartiteness and girth six. In the last case a six-cycle uses every vertex and a chord would make a shorter cycle.

## What transfers, and what does not

For binary tournaments on the seven Fano vertices, work with edge changes relative to a fixed labeled reference, not directed-triangle cyclicity indicators. The parity of changes on every noncollinear triple gives exactly the same switching class as the parity on *all* triples. Forgetting the seven line readings therefore loses no switching information; forgetting the reference or replacing flip parity by cyclicity is a different operation. This is the same octahedral relation as above, with the two shores replaced by the three binary choices.

The [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) directed the test toward the full Smith invariants rather than rational rigidity; [curvature/duality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) kept the surface homology count separate from the flag reconstruction. Three archive draws: [Dec 11 dyadic clock](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) warned that a parity loss can lift to a 4, which the index rules out here; [Dec 12 Golay banks](https://github.com/eliottcassidy2000/math/commit/a54fbf1d8fa9bf09cb26c4d3c058846d91c81e1c) suggested separating redundancy from the availability of named sites; [Dec 15 Bott banks](https://github.com/eliottcassidy2000/math/commit/72989bdba148eb4688f72f8330353584cc9c123e) suggested asking for the actual subsets, not just a dimension count. The calculation does not produce an independent trace or a cancellation bound for any real prime root.
