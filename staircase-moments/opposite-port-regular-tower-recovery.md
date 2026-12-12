# Opposite ports in a regular tournament tower

[Source, proof and exact replay](https://github.com/eliottcassidy2000/math/blob/2f4c5da2671cd539bc6dd0346bc89bcaea5bea22/research/paired_cyclic_regular_towers_recover_countable_tournaments_20261212.md).

**Typed map.** Given a tournament, put each vertex on two ports and add an apex. The signed matrix between two pairs is the original sign times the rank-one matrix with first row (1,−1) and second row (−1,1). Set each apex triangle cyclically. Complete-pair prefixes are exactly regular, one-port intermediates near-regular, and the antisymmetric compression recovers twice the original adjacency.

**Unmarked recovery.** Opposite vertices have complementary directions to every third vertex. If the source tournament has neither source nor sink, the apex is the unique vertex with no opposite. Recover the source as its outneighborhood, and recover a port pair by choosing the unique opposite in the apex's other shore beaten by the first port. This recovers isomorphism and the automorphism group, not just a score sequence. The directed triangle obtained by doubling a singleton is the boundary case: it has no intrinsic apex.

**Loss control.** Source tournaments made from arbitrary ordered 3- or 5-vertex strong components survive as continuum many distinct countable objects. Their paired prefixes, however, all converge in finite induced densities to the uniform circular tournament. Within-block comparisons cost only linearly many edits and disappear in the dense metric. Thus the degree margins and even the full limiting density vector can agree while the intrinsic local configuration differs.

**Open comparison.** This is a family of two-port diagrams. It does not show that a specified deterministic seam rule realizes the family or that the marks descend across arithmetic places.
