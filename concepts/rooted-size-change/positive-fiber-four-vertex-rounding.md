# Positive fibers and four-vertex rounding

- **Object:** a graph with one triangle witness per edge, and a copy count per vertex in [1,2].
- **Move:** balanced opposite changes on the endpoint pairs of an induced P₄ or 2K₂. Independent block signs preserve total order and cancel cross-block score changes in expectation. The internal two edges outweigh the at-most-one cross edge.
- **Read:** the exact edge score is the quadratic form in endpoint weights. Every copied edge keeps the page count of its witness fiber. A nonedge exchange has affine score and removes fractional coordinates until the remaining coordinates form a clique.
- **What is lost:** the mean edge density or a matching of arbitrary proposed links does not record the two endpoint pairs and their cross edges. Allowing zero copy counts can erase witnesses even when a quadratic score predicts gain.
- **Repair:** keep the full induced four-vertex chart, positive fiber bounds, and the original named triangle. The final fractional clique costs at most 1/3 edge at cap one.
- **Next test:** find a way to rule out the required uphill density at every intermediate parent for any sequence of bounded first gaps in Erdős #600. This card proves the necessary uphill condition, not the conjecture.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/82fc58a7b169cbe16f10520ac62df39b007764be/research/erdos600_partial_blowup_positive_four_vertex_rounding_20261214.md) · [Uniform-subset predecessor](https://github.com/eliottcassidy2000/math/blob/304f844d5a14aa5c730690939f9a075d89802a53/research/erdos600_long_gap_windows_and_partial_blowup_envelope_20261214.md).
