# Exact integral face-lift exponents for cyclic Sylow groups

Extend the [prime-support criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/5c3ac5c362f61dea8669d6e50b5ab5557e41a5c9/research/invariant-face-lift-prime-support-sylow-criterion.md) and the [delayed reduction example](https://github.com/eliottcassidy2000/math/blob/5cda79bbbf7836cb191dd33116748423d9f6980c/research/marked-invariant-lift-hidden-prime-bockstein-delay.md). Let H fix the coarse vertices and act on each port fiber B_i in a transversal simplicial refinement. For an integral cycle z, let I(z) be the positive generator of the ideal of m such that mz is the projection of an H-invariant integral fine cycle. The ideal is nonzero: lift via arbitrary ports, then average by summing over H.

Set b_i to the minimum p-adic valuation of an H-orbit size in B_i. If a Sylow p-subgroup P of H is cyclic, the exact answer in every face degree is
```
v_p(I(z)) = max({0} ∪ { b_i − v_p(z_F) : z_F ≠ 0, i ∈ F }).
```
The formula permits nonunit coefficients. At a prime where the Sylow is noncyclic the right side is still a lower bound.

Every invariant tuple orbit surjects onto a port orbit at each corner, so its cardinality is divisible by p^b_i. This proves the lower bound. For the upper bound, b_i also equals the minimum exponent among P-orbit sizes. For any chosen port, the p-part of its H-orbit size is at most its P-orbit size, by the stabilizer formula. Equality can be attained on an H-orbit of minimum valuation by conjugating a Sylow subgroup of its port stabilizer into P and moving the port by the same conjugation.

Choose once at each vertex a port of minimal P-orbit size p^b_i. Because subgroups of a cyclic p-group are nested, the stabilizer of the selected tuple above F has index p^b_F where b_F=max_(i∈F) b_i. Let Θ_F be the signed orbit sum of this tuple, using a common coarse vertex order. On any subface the projection of its orbit hits the selected subface orbit with constant multiplicity. Thus Θ_F/p^b_F is a rational augmentation-one chain section, compatible with every signed boundary. Applying it to p^t z, where t is the displayed maximum, gives an integral P-invariant fine cycle. Summation over H/P gives an H-invariant integral fine cycle projecting to [H:P]p^t z, and [H:P] is prime to p. This gives equality.

If every Sylow subgroup is cyclic and the supported coefficients are ±1, I(z) is exactly the lcm of the vertex orbit gcds. The independent ternary rotations in the [pair-invisible octahedron](https://github.com/eliottcassidy2000/math/blob/1434b87af0d383b7c6786fdad136f02d04da1f40/research/tournament-higher-face-orbit-prices-pair-invisible-octahedron.md) have a noncyclic Sylow 3-subgroup: incomparable port stabilizers are where the extra exponent can enter. This is an integral exponent law, not a formula for when a reduction first fails or for a global height estimate.
