# Thin-shore pocket contact: precisely what erasures do to the cycle gcd

Combine the [anisotropic pocket column-deletion rule](https://github.com/eliottcassidy2000/math/blob/2d5bc3b5da2e45a1ed6c9faec0952a5d2085d8ed/research/euler-gilbreath-anisotropic-pocket-torsion.md) with the [two-full-matching torsion model](https://github.com/eliottcassidy2000/abstract-structures/blob/b07e27ad2a4eb79f0579a69be6788e5fe9484e19/concepts/marked-path-jet-comparison/gilbreath-thin-shore-random-torsion-law.md). The thin shore has labels 0 and 1. On each of the remaining bipartite cycles, index positions so label 0 joins B_i to C_i and label 1 joins B_(i+1) to C_i. Contact means a column is deleted in the squarefree incidence presentation. Assume the hypotheses of the anisotropic deletion theorem when applying these rules to pockets.

If both thin labels contact, torsion vanishes. Otherwise it remains cyclic, and its order is the gcd of the following integers:

1. Every half-cycle length j.
2. Every difference of two contacted indices on the *same shore of the same cycle*.
3. Every difference h−h' between doubly contacted cycles, where h=i_C−i_B for any contacted B and C index in that cycle.

An empty collection of the second or third kind simply adds no condition. Index choices and the representatives defining h cannot affect the gcd. In particular one contact per shore preserves torsion, stronger than the single-coordinate protection without a shore partition. Contacting one B and one C on the same cycle is harmless. But two cycles, each with one B and one C contact, can kill torsion even when neither shore has a repeated contact within a cycle.

## Integral elimination

The old presentation has one generator per color and a shared constant. Use the separate origins of the A, B and C shores to gauge away the constant differences. On each shore with at least one deleted color, choose the deleted color as origin and impose equality of all deleted values on that shore; its original common value is a free origin independent of the other shores. Thus it suffices to impose equalities within each shore on the untranslated equations, then remove the free origins. A deleted pair of A labels means δ=0 for the surviving difference variable δ=a_1−a_0. A single A deletion only consumes an origin.

After flipping the C sign, the normalized relations are b_i=c_i and b_(i+1)−c_i+δ=0. Along a cycle of half-length j they have a unimodular elimination to b_i=c_i=r−iδ and jδ=0. Introduce symbols U,V equal to the common contacted (normalized) values in B,C where present; each defined symbol is eliminated by one of its defining equations. Within a cycle with at least one contact, use one contact equation to eliminate r. Further contacts on the same shore of that cycle impose their index differences times δ. If both shores contact there, the other shore gives U−V=hδ. Use one such doubly contacted cycle to eliminate U−V; the others then impose precisely (h−h')δ=0. No other nonunit relations remain. Consequently the entire torsion comes from the stated scalar gcd, with untouched origins and cycle roots contributing only free factors.

## Examples and a sharp random-contact comparison on one long cycle

With two cycles of half-length 3, contact B_0 and C_0 in the first and B_0 and C_1 in the second. The original order is 3; the relative offsets 0 and 1 kill it. If the second C index is instead 0, all four contacts preserve order 3. In the single-cycle case of half-length n, two distinct uniformly chosen contacts on one shore leave order gcd(n,d), where d is uniform in 1,…,n−1 (order the sampled pair first). The reduced order equals a proper divisor k of n with probability φ(n/k)/(n−1), and never equals n. For prime n the pair always kills all torsion. By contrast, two contacts split across B and C preserve the original order n, regardless of their locations. This accounts for the different fates of the same number of missing readings using the named cyclic seam, not just its size.

These are finite contact/register laws; they apply to the combinatorial models even if a particular contact pattern is not achievable by the anisotropic width inequalities, and make no claim of consecutive-prime realization.

## Literal width-ten pockets: same size, order 4 or 1

Use two alternating cycles of half-length 4, and scale to 2 exactly the four marked colors B_0,C_h on each cycle; all other colors (including both thin labels) have scale 3. Choose h=1 on the first cycle and h=1 or 2 on the second. The marked colors are independent in the cycle graph: B_0 is adjacent only to C_0 and C_3. At total width 10 the eight triples containing one marked color have free width 2; the other eight have free width 1. Each marked color is omitted by a width-two pocket on the other cycle, so all four and only these four columns contact. The pockets are disjoint: distinct linear triples differ in at least two colors on each side, so entering both would take at least four units beyond either lower corner, but even the larger free width is only two.

Both constructions therefore use the same 18 colors, 16 pockets, and 1,512 unread inventories (8·171+8·18). For offsets (1,1) the group is ℤ/4; for (1,2) it is trivial. It is the relative offset, not the pocket count, width distribution, or number of vanished columns, that decides the integral defect.
