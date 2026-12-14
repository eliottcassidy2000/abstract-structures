# Half-neighborhood reflection: from Gram fibers to anonymous probes

**Input.** Two named-survivor completions agree on the entire two-step Gram matrix. The unknown columns are four hidden sites; the six active rows are the opposite-edge pairs of a tetrahedron. Switching takes each row to its opposite edge.

**Transfer rule.** Take one weighted count per hidden column but forget their order. The switch reflects those four counts about half the total probe weight. The centered cubic is three times the product of the weight differences in the three opposite-edge pairs. Hence it detects exactly when every pair is unbalanced, and the smallest absolute imbalance gives the exact bottleneck separation.

**How to use.** When a Gram fiber stalls in another problem, look for a reflection on the hidden coordinates, then ask which odd centered moment first changes sign. On the tetrahedron ordinary pair measurements are blind; a triple common-neighbor count is a parity read on the three opposite pairs. An unordered noisy measurement has an exact optimal mass budget in this specific fiber. Do not assume the same cubic is complete for larger switching sets.

[Exact proof and replay](https://github.com/eliottcassidy2000/math/blob/c91e4278f24a1d1f0fe2f041749c638b78613778/research/petersen_switch_exact_anonymous_probe_distance.md) · [Atlas reconstruction theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/92f193a9ad46a9131b888dec931c6b2e8a02f802/abstract-concepts/erased-strongly-regular-neighborhoods-petersen-switch.md) · [Original switching paper](https://users.cecs.anu.edu.au/~bdm/papers/GodsilMcKayCospectral.pdf)
