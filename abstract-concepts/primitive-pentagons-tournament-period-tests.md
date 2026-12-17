# Primitive winding, not the shape of the pentagon

This checks all five-vertex tournaments, extending the [two-pentagon winding proof and its archive concordance](https://github.com/eliottcassidy2000/math/blob/9931fdf417e75094946debe856d212652c576d9f/research/ramanujan-tournament-two-pentagons-nemenyi-period-dyadic-blind-spot.md). [Euler's pressure-period board](https://github.com/eliottcassidy2000/abstract-structures/blob/0bdcc946bd8a31d6d536b876e4479320968b6d32/research/nemenyi-three-periods-minimal-five-vertex-tournament.md) illustrates the independent missing periods; the [regular carousel computation](https://github.com/eliottcassidy2000/math/blob/ccd683f7f598416892ba2504936236a377f24e00/research/carousel-pentagon-square-nemenyi-pressure-glyph-tensors.md) independently isolates the order-two alias. This note compares the **full bank of directed Hamiltonian pentagons** across the strong classes.

Use invertible transport on oriented edges. Fill every cyclic triangle, and then every directed Hamiltonian pentagon. Flatness of the measured transports means precisely that the representation of the path groupoid factors through these attached faces. A canonical Mac Lane associator on the marked transfer spans puts no further relation on this group. The continuous analogue is closing the named chart, rather than checking coordinate-independent stresses alone.

Exactly three of the six strongly connected five-vertex classes become simply connected after both banks. The other three leave free groups of ranks 2, 2 and 1. In particular the regular class's C2 ambiguity appears if the double-winding pentagon is used *alone*, not when the full directed bank is used.

| Canonical mask | Cyclic triangles | Directed pentagons | Based pentagon words after triangular collapse | Group left |
|---:|---:|---:|---|---|
| 8 | 3 | 1 | c⁻¹ a⁻¹ | free rank 2 |
| 10 | 3 | 1 | c⁻¹ a⁻¹ | free rank 2 |
| 12 | 4 | 1 | b⁻¹ | free rank 1 |
| 40 | 4 | 3 | a; a⁻¹b; b⁻¹ | trivial |
| 41 | 4 | 2 | a; a⁻¹b | trivial |
| 76 | 5 | 2 | a; a⁻² | trivial |

Reproduction: index the edges (i,j), i<j, lexicographically from bit 0. Bit 1 means i→j; take the least mask under all 120 vertex permutations of each of the 1,024 masks. The remaining masks outside the table are 0,2,4,5,9,11 and have no directed Hamiltonian pentagon; each graph in the table is strong because it has one. With just the cyclic triangles filled, repeatedly delete the least-index remaining edge incident to exactly one remaining face together with that face. For an edge read in the increasing-endpoint direction store the two-edge detour through the third vertex. Every face peels in each class. In the resulting connected graph greedily form a spanning tree by increasing edge index; number the non-tree edges a,b,c in increasing order and orient them from smaller to larger endpoint. Expand each original directed pentagon along the stored detours, rooted at 0; erase tree moves and use group inverses on reversed non-tree edges. This yields exactly the listed words as the other four vertices are permuted lexicographically. Each nontrivial relator then eliminates one generator or is redundant. This is a nonabelian test, not a rank calculation on signed counts.

Practical lesson for the braided and arithmetic tensor archive: a faithful contraction along every tested loop can still miss *free* periods on three boards. A dyadic improvement to a read cannot restore a loop that was never measured. Over the regular board, the two directed pentagons have unequal winding index, and one primitive period read suffices. These distinctions are useful when choosing between the old named middle-port matrix tests, stress charts, and braid returns.
