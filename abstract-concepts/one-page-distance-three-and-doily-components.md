# The fourth local pair separates doily components from the core

Start from the [doily repair carrier](petersen-cyclic-conflict-hyperedges-and-frozen-banks.md) and the [one-page low-codegree endpoint cover](https://github.com/eliottcassidy2000/math/commit/d0e43de4620c889ce7f917c2479e98a921848d73). The link at a vertex is a perfect matching. When an initial shortest path has length three, its distance-two pair must have at least three independent witnesses off the endpoint cover. Those occupy three local matched pairs, and the last edge occupies a fourth. Thus a radius-two ball avoiding the endpoint cover and degree-eight vertices is a whole component.

A diameter-two component with no low pair and maximum degree eight satisfies the one-neighbor-per-outside-triangle axiom: missing a triangle requires nine distinct witnesses. That forces constant valency and codegree; the degree-eight spectrum has nonintegral multiplicity, leaving the 15-vertex doily parameters besides an isolated triangle or point. This obtains constant codegree locally without imposing it in the [commutator benchmark](https://github.com/eliottcassidy2000/math/commit/9c8d04be2ddc7d65dc053576c680ef0e49c38a6f).

A different distance read builds page-neutral inserts: color the graph square, then add triangles on disjoint triples of a single color. Those insertions share no old pages. The bounded-degree argument does not control the high-valency core or settle the asymptotic limit.

[Proof](https://github.com/eliottcassidy2000/math/blob/07a6da58b129946a5a14dde4a76b2a947ba96afc/research/erdos600_degree_six_codegree_barrier_and_square_packing_20261213.md).
