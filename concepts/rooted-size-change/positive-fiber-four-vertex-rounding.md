# Positive fibers and four-vertex rounding

- **Object:** a graph with one triangle witness per edge, and a copy count per vertex in [1,2].
- **Move:** balanced opposite changes on the endpoint pairs of an induced P₄ or 2K₂. Independent block signs preserve total order and cancel cross-block score changes in expectation. The internal two edges outweigh the at-most-one cross edge.
- **Read:** the exact edge score is the quadratic form in endpoint weights. Every copied edge keeps the page count of its witness fiber. A nonedge exchange has affine score and removes fractional coordinates until the remaining coordinates form a clique.
- **What is lost:** the mean edge density or a matching of arbitrary proposed links does not record the two endpoint pairs and their cross edges. Allowing zero copy counts can erase witnesses even when a quadratic score predicts gain.
- **Repair:** keep the full induced four-vertex chart, positive fiber bounds, and the original named triangle. The final fractional clique costs at most 1/3 edge at cap one.
- **Next test:** find a way to rule out the required uphill density at every intermediate parent for any sequence of bounded first gaps in Erdős #600. This card proves the necessary uphill condition, not the conjecture.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/82fc58a7b169cbe16f10520ac62df39b007764be/research/erdos600_partial_blowup_positive_four_vertex_rounding_20261214.md) · [Uniform-subset predecessor](https://github.com/eliottcassidy2000/math/blob/304f844d5a14aa5c730690939f9a075d89802a53/research/erdos600_long_gap_windows_and_partial_blowup_envelope_20261214.md).

## Adjacent caps: keep the witness collision polynomial

If the cap does not double, positive fibers alone do not preserve it. Mark each edge's old common-neighbor set. A forbidden group of cloned witnesses contributes a **negative squarefree monomial** to the fractional edge certificate. A nonedge pair exchange is still convex; a final fractional clique costs at most (b+2)/8 edges. The exact operation is fixed-total copy-count rounding, not a product of independent witness marginals after rounding.

[Collision polynomial, exact-size proof and replay](https://github.com/eliottcassidy2000/math/blob/d8b824ff28c545b11d7c76320b6d446bd4b994d7/research/erdos600_collision_polynomial_exact_size_rounding_20261214.md) · [Matching packing improvement](https://github.com/eliottcassidy2000/math/blob/9e6ce75810799a127cae29c55aaf2aca09c91d98/research/erdos600_partial_blowup_square_root_edge_bonus_20261214.md) · [Cubic-trace superlinear gain for the first cap](https://github.com/eliottcassidy2000/math/blob/68f79cdacee14b8472397cb0597decadee07342e/research/erdos600_cap_one_cubic_trace_three_halves_blowup_bonus_20261214.md).
