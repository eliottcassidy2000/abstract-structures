# Odd-walk length is the exact condition number for pair products

**Objects.** Positive labels x_v; a measured edge uv reports x_u x_v. Mark erased edges rather than assigning them arbitrary values. Logarithms turn each surviving edge into a sum.

**Preserved and lost.** In a connected bipartite component, multiplying one shore by c and dividing the other by c preserves every report. A surviving odd cycle removes this gauge. Over binary XOR the sign change disappears, so this is not the marked-cut criterion for the [balanced pair-XOR bank](https://github.com/eliottcassidy2000/math/blob/7bc6d7ef3fe34f1fbf4638fe344d3a2afd28df91/research/gilbreath-balanced-pair-xor-two-endpoint-all-optimizers.md).

**Proof move.** On the bipartite double cover, the log labels lift to an antisymmetric potential. Unit absolute log-product error means this potential is 1-Lipschitz. The difference of the two distance functions from opposite lifts, divided by two, attains the sharp bound at a marked vertex. Thus the maximum error factor is half the maximum shortest odd closed-walk length. It is infinite when the reciprocal gauge survives.

**Sharp example and limitation.** One flagged erasure needs N+1 edges for N≥5. Two odd cycles joined by a path (possibly a shared vertex) give every optimizer. A single spanning minimal graph is not uniformly stable: the sharp error factor grows linearly in N. Repeating small cells gives a constant bound at an increased density of edges. Disjoint triangles give a sparse sufficient test for the twin-prime term conditional on concentration, not a way to establish concentration.

[Proof, exact optimizer calculation, and twin-block application](https://github.com/eliottcassidy2000/math/blob/e0c9a3eb377b27ecc6d1f0a34d22087693a98fee/research/ramanujan-hardy-littlewood-triple-pools-and-sharp-erasure-graphs.md).
