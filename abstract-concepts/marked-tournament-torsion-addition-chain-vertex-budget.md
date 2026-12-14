# Addition chains compile marked torsion into a transitive tournament

[Construction and lower bound](https://github.com/eliottcassidy2000/math/blob/0d06c65683f5f6f745f3139bf2255f1cb4f186d1/research/transitive_tournament_marked_torsion_logarithmic_addition_chains_20261214.md).

To force n·a=0, use a vertex for every exponent of an addition chain for n+1. A chord with the same color as a root reference edge adds that reference to the earlier vertex. The final shortcut is labeled a, imposing (n+1)a=a. All other labels eliminate and the ring retains exactly the desired square-zero torsion. Multiple colors give independent cyclic summands; mixed products are killed by the chords between their first vertices.

This uses Θ(log |G|) vertices for any finite abelian degree-one torsion group G. For the lower bound, eliminate colors; the remaining incidence row differences have norm ≤sqrt(6), so the torsion order is exponentially bounded in the number of vertices. The ordinary Hamiltonian-path count is still one. Compare [dependent Newton gluing](dependent-frobenius-ladder-newton-defect-module.md) and [equivariant marked banks](frobenius-equivariant-bank-permutation-and-subfield-palette.md).