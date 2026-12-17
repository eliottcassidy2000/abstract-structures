# Which primes can obstruct a symmetric integral face lift?

The [pair-invisible octahedral example](https://github.com/eliottcassidy2000/math/blob/1434b87af0d383b7c6786fdad136f02d04da1f40/research/tournament-higher-face-orbit-prices-pair-invisible-octahedron.md) computes exact exponents for translations. For arbitrary finite port actions there is an exact **prime-support** criterion even when the exponent is not yet known.

Take a marked simplicial complex X and its transversal refinement X[B], with a finite group H fixing each coarse vertex and permuting each port set B_i. Fix an integral simplicial cycle z. Let I(z) be the least positive integer m for which mz is the projection of an invariant integral fine cycle. This exists by choosing one port per vertex, lifting normally, and summing its H-translates. Write g_i for the gcd of the H-orbit sizes on B_i. For a prime p the following holds:

**If the coefficients of z on its support are prime to p, then p divides I(z) iff p divides g_i at some vertex occurring in its support.** In particular for an oriented simplicial surface with face coefficients ±1, the prime support of the entire invariant lifting price is read at the vertices. Shared rotations can change its exponents, but cannot add or remove a prime without changing the port-orbit data at some vertex.

For necessity, an invariant fine chain has constant coefficients on every orbit of transversal tuples. A tuple orbit equivariantly surjects onto the orbit of any one of its ports, so every projected coefficient on a face containing i is a multiple of g_i. If p divides g_i and that face has unit coefficient, p divides every admissible m.

For sufficiency, work over Z_(p). If g_i is a unit there, Bézout on orbit sizes gives an invariant augmentation-one chain s_i on B_i. On every face in the support and its closure use the tensor of its s_i. Augmentation then makes the resulting map commute with every signed boundary and project to the identity. Apply it to z. Clearing its denominators gives an invariant integral lift of mz with p not dividing m. Equivalently, for a Sylow p-subgroup P of H, g_i is a p-unit exactly when P fixes some port in B_i: an orbit has size prime to p iff its point stabilizer contains a conjugate of P.

## Quantitative bounds in the same proof

If z has coefficients ±1, put b_i=v_p(g_i). Then
```
max_(i in support) b_i ≤ v_p(I(z)) ≤ max_(face F in support) Σ_(i in F) b_i.
```
The upper bound is obtained by taking invariant port chains of augmentation g_i, dividing each by g_i, then clearing the denominators of the resulting face chains over Z_(p). The lower bound uses projection onto port orbits as above. One may strengthen it to the maximum of the valuations of the gcds of the actual tuple-orbit sizes on the marked faces. For independent transitive actions, those orbit sizes are the products of the fiber sizes, matching the upper bound. For synchronized translations with equal fiber size and an available diagonal tuple over each face, the compatible diagonal orbit sums attain the vertex bound. These are the two different prices on the same marked tournament surface.

This complements the [integral link decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/ae7950bbc1049200e3472ab0037eefa825e26f19/research/tournament-transversal-hypergraph-all-degrees-integral-links.md). The criterion accounts for invariant representatives rather than the homology group alone, and it does not assume a global height bound or yield one.
