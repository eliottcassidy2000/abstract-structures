# Sparse Frobenius cycle alignment is a gcd, and corruption is a cut

**Carrier.** A slot at degree d reports cycles of g^d with stable local cycle IDs, not axis labels. A link reports the table of cycle-intersection sizes. Links between the same slots share the local IDs.

**Clean dictionary.** Positive intersections assemble the cycle partition at the gcd of the degrees in each connected slot component. Conversely put a cyclic coordinate on each gcd-orbit and take further powers: this reconstructs all local link tables up to consistent renaming. In particular, a clean spanning tree is enough; actual generator orientation is not recovered.

**Exact corruption metric.** With vertex reports clean, choose an affordable prime set S (cost 2^(|S|−1)·product(S) ≤ number of axes). Color each vertex by an element of S dividing its degree. The least possible number of differing link tables between any two source types is the minimum number of edges crossing such a coloring. This is a graph cut, not the Hamming distance for the separate slots.

[Proof, triangle example, replay, and archive comparisons](https://github.com/eliottcassidy2000/math/blob/d5ed33074eec8b4869af6bc645ccbd9cc63e42b7/research/weil-witt-aligned-frobenius-cycle-overlaps-exact-distance.md). This is a finite cycle-report model, not a coherent arithmetic transport.
