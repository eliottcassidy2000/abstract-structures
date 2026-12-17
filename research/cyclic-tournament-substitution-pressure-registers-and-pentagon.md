# A substitution law for tournament pressure registers

The archive separates rebracketing a registered transport, permuting its factors, and forgetting its middle indices. The new result below counts exactly the additive returns that can still be hidden after every directed triangle test passes. It is about the complex of **cyclic** triples; the transitive-face complex in the spherical refinement work is a different construction.

## Archive trail

- [September: Collatz carry and coherence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_pentagon_operator_coherence_20260930.md). An ordered comparison remembers affine scalings as well as the carry.
- [November: the marked tournament pentagon and stellohedron](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md). Actual moves on a marked tail close with more than pentagons: transport squares between moves matter.
- [November: Neményi’s isothermal stress recovery](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session285_five_web_20261112/stress/PROOF.md). The fixed chart supplies four real amplitude coordinates and a pressure constant. A local free parameter is not a global single-valued primitive.
- [December: Mac Lane on marked tournament spans](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md). Four spans give the same four moves and three named seam isomorphisms in every bracketing. A pentagon commutes on that record, not by killing a spatial circuit.
- [December: golden conductor and Neményi](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209/README.md). Adjacent samples make the transfer regular in all bracketings, even when eliminating the marks on the complete interval stops giving a function.
- [December: braided transport and arithmetic tensor geometry crosswalk](https://github.com/eliottcassidy2000/abstract-structures/blob/adbdee6bde4164aa6345c71c940a5492324b5db7/research/archive-braided-transport-and-arithmetic-tensor-geometry.md). The braid changes the marked factorization; the shared-index tensor contracts it. Neither a whole endpoint operator nor its count measures all intermediate marks. The [registered two-tiling product](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ramanujan_tournament_frobenius_registered_seam_tensor_20261212.md) is APB, with the actual common registration P.

## Exact integral substitution formula

Let X(T) have the complete graph of T for its 1-skeleton, and fill just the directed 3-cycles. Replace each coarse vertex i of U by a nonempty tournament B_i of size m_i, with all edges across two blocks following the coarse arc. In the cyclic link L_i take **all** other coarse vertices, including isolates, and join j to k when {i,j,k} is cyclic. Write c_i for its number of components. Call a coarse edge uncovered if it lies in no directed 3-cycle. Then, with marked base vertices chosen in the blocks,

    H1(X(U[B_i]); Z) ≅ H1(X(U); Z) ⊕ ⊕_i H1(X(B_i); Z) ⊕ Z^D,
    D = Σ_i (m_i−1)c_i + Σ_uncovered {i,j} (m_i−1)(m_j−1).

In particular the substitution itself adds no torsion. This is an integral decomposition, not a claim that the coarse and internal homology groups must be torsion-free.

Proof. Use the internal stars from the base vertices and the edges of a coarse tree between bases as a spanning tree. Equivalently, split the graph cycle group into the coarse cycle group, the internal cycle groups, and corrected excess cross edges: subtract the base-to-base arc and the two internal star legs to make each excess edge into a closed chain. For each cross edge use the integral change of basis from these corrected edges to one-end changes (one nonbase vertex) and mixed differences (both ends changed, minus both one-end changes). Choose the one-end changes signed outward from the changing vertex. These are the single-row, single-column, and two-by-two differences of a cross block in the marked binary table.

Every noninternal cyclic triangle uses three distinct blocks. For each cyclic coarse triple, first take its base triangle; taking the difference with just the i-port changed identifies the i-port offset on its two incident coarse edges (with the outward sign convention). Taking the double difference with i- and j-ports changed kills the mixed difference on edge ij. The triple difference is zero because each edge uses only two ports. This exhausts all lifted triangle relations by inclusion–exclusion. Thus each nonbase i-port leaves exactly one independent integer offset per component of L_i, and mixed differences survive precisely at uncovered edges. The coarse and internal triangle relations stay in their own summands. No step divides by any integer.

Example. Let T_d be the d-fold uniform substitution of the directed 3-cycle, starting with a singleton T_0. Each cyclic link in the coarse 3-cycle is connected and every edge covered. Its own filled triangle kills H1, so the ranks obey b_d=3b_(d−1)+3(3^(d−1)−1), b_0=0. Hence

    b_d = ((2d−3)·3^d + 3)/2.

The ranks on 3, 9, 27 and 81 vertices are 0, 6, 42 and 204. They count names and are not a result about unlabelled metagraph nodes or Chan–Pak. Direct boundary-rank calculations over F2, F3 and F5 replayed the formula on 1,099 labelled coarse tournaments up to order five with two-vertex blocks, plus 2,000 deterministic mixed-block examples.

## A literal Neményi realization, not just a shared word

Use the trace convention in the November stress proof. On 1<|z|<2 take the chart factor h=i/z² and the nonvanishing amplitude |z|²+1. A square root of h is a constant times 1/z, so the local isothermal primitives differ by translations on continuation and define the same two foliations. The trace differential dp=−2 Re(i dz/z) has increment 4π on a positive loop. This is the local stress family with monodromy; a branch with a nonzero period is not claimed to be a single-valued stress on the annulus.

Pick a path to each named vertex point from one common point. Route each arc along the reference paths with any prescribed integer number of extra windings. The trace return on a cycle, divided by 4π, is exactly the sum of those windings: reference paths cancel. No embedding or noncrossing requirement is imposed. Since the graph cycle lattice has a fundamental-cycle basis, any integer homomorphism H1(X(T); Z)→Z can be encoded this way. All directed triangle pressure tests then pass, and each free coordinate of the formula can independently carry the nonzero return. With fixed real or integer-linear loop tests, b_d independent measurements are necessary and sufficient to certify zero return on this family. Fewer measurements on the integer family leave a nonzero integer kernel because the normalized matrix of loop reads is integral.

Every path acts by an affine translation on the marked pressure. After normalizing closed periods these have shear matrices [[1,w],[0,1]], so an arithmetic tensor representation can see w modulo any chosen modulus, with exactly the expected digit loss. More concretely choose the reference paths as pressure origins at each vertex, so also each arc is the integer shear w. A Marked span pentagon of four such arcs just reassociates those same moves: both routes agree even when the loop has a nonzero return. The braid and tensor observations can now be made on the **same named ports**, without claiming real pressure translations detect nonabelian braid holonomy, torsion, or the hidden associator classes of the golden conductor. That distinction is what the archive’s three kinds of pentagons require.
