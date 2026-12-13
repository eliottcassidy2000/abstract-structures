# Alexander’s exterior and the tournament spectrum

The [1924 horned sphere](https://pmc.ncbi.nlm.nih.gov/articles/PMC1085500/) is intrinsically a sphere but its exterior has nontrivial fundamental group. Here are three distinct reads:

| Read | What it keeps | What Alexander’s example changes |
|---|---|---|
| Abstract sphere and surface orientations | Intrinsic vertices, faces, and homology | Nothing: the round and horned surfaces are homeomorphic. |
| Dense tournament motif profile, spectral scale, score multiset | How the arcs are allocated in aggregate | Sparse exterior data can be inserted near any reference profile. A separate construction preserves the complete score multiset and directed triangle count exactly. |
| Exterior overlap graph with maps between stages | Ordered edge words, triangular relations, and which loops die | A loop survives forever in Alexander’s exterior; every loop dies at some stage in the round case. |

A bounded-degree convex cube cover makes the exterior into a flag nerve read from tournament disagreements. Reverse independent directed triangles to preserve every score. To remove external names, [regular score stamps](https://github.com/eliottcassidy2000/math/commit/2288087f1259f22a21ee7774b11e0c28e1ecc49b) place recovered code vertices in singleton score classes. [Main construction and separation](https://github.com/eliottcassidy2000/math/commit/39db93ea7014cb93b6e764d0d07cae650092da0d).

The exterior's first homology vanishes by Alexander duality. Its nontrivial group is perfect, so abelian voltages and even monodromy on at most four sheets cannot detect it. This is a precise limit on analogy with the [marked cyclic double covers](https://github.com/eliottcassidy2000/math/commit/2721b335ddab0cce818798931273a5f2640eb50e): surface orientations and exterior loop relations are different targets.
