# Noisy oriented triangle traces have a sharp local correction rule

The [unoriented regular-tournament deck](https://github.com/eliottcassidy2000/math/commit/3be30a4b40678fbaa32d71f6238cdb78af185b20) uses a degree condition to get distance four. There is a separate exact all-order code for **oriented** traces of an arbitrary tournament, with no regularity assumption. It determines every induced Hamiltonian-path count via the [anchored report theorem](https://github.com/eliottcassidy2000/abstract-structures/commit/eb3d51aa0800bc0c31a0fe58003636b401962133).

For each labeled oriented face let C_ijk=S_ij+S_jk+S_ki in {-3,-1,1,3}, with S=A−Aᵀ. Store one orientation per unordered face and extend by antisymmetry. Distinct such decks on n≥3 vertices are at Hamming distance at least **n−2**. The bound is attained by one arc flip, even among decks with different induced Hamiltonian-path polynomials. Consequently arbitrary errors and erasures are correctable exactly when 2s+e<n−2 in the uniform worst-case guarantee.

## Proof and a local decoder

The four-face identity on a tetrahedron is exact:
    C_ijk = C_vij + C_vjk + C_vki.
For a differing face ijk, each distinct v outside it must cause at least one of those three faces to differ. The witness sets for different v are disjoint, and the original differing face adds one, giving n−3+1. An edge flip affects exactly its n−2 incident triangles. To force a path-polynomial difference, take a transitive order and reverse 1→3: the labeled triple {1,2,3} changes from one Hamiltonian path to three. The usual two-codeword adversary therefore also rules out output-only recovery at distance threshold.

One need not solve a global decoding optimization. For each target face, use the direct reply as one vote and one algebraic three-face vote per outside vertex. These n−2 votes have disjoint source entries. One corrupt report affects at most one vote in this target's tally, and one erased report invalidates at most one. A strict plurality recovers the face whenever 2s+e<n−2. To get path counts it suffices to decode the anchored faces, using the other faces as check cells, then run the constructive anchored recovery and count in any compatible chart.

This is the linear tetrahedral check, not the unsigned triangle code or the nonlinear absolute-difference recurrence. It explains why a missing oriented sign can be reconstructed from local closed-return checks while unordered cycle support calls for a different certificate.
