# Involution tree-count factorization

For a connected graph with an adjacency-preserving involution, let Q retain the edge multiplicities between distinct vertex orbits, q count two-vertex orbits, and C be the integral antisymmetric Laplacian block. Then tau(G)=tau(Q)det(C)/2^q. This follows by orthogonal decomposition, with invariant block D^(-1/2)L_Q D^(-1/2) and marked orbit sizes D. Internal mate edges affect C but not Q. Forgetting multiplicity destroys the formula.

[Proof and exact tournament census](https://github.com/eliottcassidy2000/each-problem/commit/5d3b07e503501c465b3dc69c00997c3a7cecb20d). Fraction-free integer elimination repairs a 13-digit rounding error at n=6 and the float overflow at n=7. The direct simple quotient and weighted quotient tree counts are separate.
