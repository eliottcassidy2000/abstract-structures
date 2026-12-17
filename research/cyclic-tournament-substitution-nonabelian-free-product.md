# Nonabelian substitution law for the cyclic-triple tournament complex

This lifts the [integral pressure-register decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/284bc19cfe7f8342a2979fb0ce93404a61df4e26/research/cyclic-tournament-substitution-pressure-registers-and-pentagon.md) from abelianized returns to the actual ordered loop group. It answers the structural contrast raised by [Heraclitus's dihedral/quaternion Latin sheets](https://github.com/eliottcassidy2000/math/blob/7ae56c61cfc729c23f46d8ebd724d43b2a7fac88/research/heraclitus-latin-tournament-nonabelian-return-invisible-to-all-smith-tests.md): filling **every** cyclic triangle of a lexicographic blow-up is a much stronger operation than marking only two Latin sheets. Their ordered group-law presentations are not the full cyclic complex used here.

For a tournament T let X(T) be the full 1-skeleton with exactly its cyclic triples filled. Write U[B_i] for the blow-up, m_i=|B_i|≥1, L_i for the cyclic link at i on all other vertices and c_i for its number of components. With a base port in each block, the presentation splits as a free product:

    π1 X(U[B_i]) ≅ π1 X(U) * (*_i π1 X(B_i)) * F_D,
    D = Σ_i (m_i−1)c_i + Σ_uncovered ij (m_i−1)(m_j−1).

Uncovered means lying in no cyclic triple. The isomorphism depends on the choices of trees and marked base ports. In particular the repeated cyclic-triangle substitution has a **free** fundamental group of rank ((2d−3)·3^d+3)/2 at depth d. For the full order-24 blow-up of a directed triangle by three transitive eight-vertex blocks the rank is 3×binom(7,2)+21=84: each block has 21 graph cycles and the three links add 21. This statement does not fill the transitive triples.

## Presentation proof

Choose a tree using the star within each block and a coarse spanning tree between base ports. Collapse it. Use symbols g_ij for base edges from i to j (inverting notation if necessary); write E_(a,b) for the cross edge between port a of block i and port b of block j. The normalized outgoing offset at a nonbase port a toward block j is

    u_(i,j)(a)=E_(a,0) g_ij^−1.

The base offset is identity. The graph presentation can use these edge coordinates freely: for double-nonbase edges keep E_(a,b), and recover each single-change edge as u_(i,j)(a) g_ij (or its corresponding inverse). The coarse base triangle relations impose exactly the coarse fundamental group; inner triangles impose exactly the block relations. The base relation g_ij g_jk g_ki=1 implies that changing only the i-port in a cyclic coarse face identifies u_(i,j)(a)=u_(i,k)(a). Consequently each component of the cyclic link leaves exactly one offset per nonbase port. No triangle with two ports of one block and one of another is cyclic.

If edge ij is covered, choose a cyclic triple ijk and change both i- and j-ports. Its relation solves uniquely

    E_(a,b)=u_(i,k)(a) g_ij u_(j,k)(b)^−1.

The result is independent of the chosen k because the link identifications equate u_(i,k) with u_(i,j) and u_(j,k) with u_(j,i). If ij is uncovered, no cyclic triangle even reads that double-change symbol. Finally, in a fully changed cyclic triangle all three internal offsets cancel consecutively and the remaining word is conjugate to g_ij g_jk g_ki=1. Thus every relation left after elimination lies entirely within the coarse or one block presentation. These are ordinary presentation eliminations and do not assume commuting or abelian port labels.

## Exact finite-target consequence

For a finite group H, the number of based homomorphisms to H from the new loop group is the product of the coarse and block counts, multiplied by |H|^D. This is a count of **based normalized assignments** (tree edges sent to identity); no quotient by target conjugacy is taken. In two such blow-ups with the same coarse and block groups and the same D, changing the named cross tiling cannot by itself produce a dihedral/quaternion count difference. To see the selected-sheet effect one must remove actual triangle relations, or retain a separate ordered multiplication register beyond this full cyclic filling. Mac Lane coherence still only reassociates a fixed word and does not impose the extra relations.
