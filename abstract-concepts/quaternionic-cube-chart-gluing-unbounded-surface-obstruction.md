# No fixed-size gluing test for face-trimmed quaternionic tournament charts

The [three-chart obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cada06391fd6e61d14e133018c180236aa7d0689/notes/three-chart-tournament-gluing-cycle-obstruction.md) is not a three-chart ceiling. There are collections of (4L+2) face-trimmed coherent charts, for every L≥1, with no common tournament after switching, although **every proper subcollection** has one. The ambient binary address space needs only (2+lceillog_2(L+1)ceil) directions. A chart here retains four physical square edges, not all translations of its two directions throughout the ambient cube.

## An exact compatibility test

Fix the reference direction of each undirected physical edge, and write signs additively in (mathbb F_2). Let (C_i) be the cycle space of the graph measured by chart i, considered in the ambient edge space, and (eta_i) its sign functional on (C_i). Switching vertices is addition of a graph coboundary, so a global edge word (x) restricts to the required switched chart iff its pairing with every cycle in (C_i) is (eta_i). This is sufficient as well as necessary: on each chart choose switch values by propagation on a spanning forest; each remaining edge closes a cycle whose parity agreement forces its sign. Thus global gluing is equivalent to
`
Σ_i η_i(c_i)=0 for every tuple with c_i∈C_i and Σ_i c_i=0.
`
Equivalently the assembled sign functional must vanish on the kernel of the common-edge sum map, not just on the dependencies involving two charts. The same conclusion holds if square charts allow changing each direction's orientation seed: that flips two edges and leaves the sole square cycle parity unchanged.

For square charts with each physical edge in at most two charts this has a particularly simple exact form. Join faces in a dual graph when they share a physical edge. A dependence selects the same bit at the two faces on each shared edge, and selects zero on any face containing a boundary edge. Thus dependencies are exactly whole dual components with no boundary. Each such component must have even total face parity. If it has odd parity, removing one face resolves it; with several such components the number of odd components is the minimum number of face deletions.

## Arbitrary-size circuit from a closed prism

Choose a Gray path of L unit edges in a binary cube of dimension (lceillog_2(L+1)ceil) (take a prefix of the standard reflected Gray path). Use two disjoint added coordinate axes. Take the square charts on the boundary of the product of this path with a square: four side faces per edge and the two cap squares at the ends. Each is a physical affine two-plane; every used edge lies in exactly two faces and the dual graph is connected. Hence the only nonzero dependence is the sum of all (4L+2) face boundaries. Set the prescribed face parities to have odd total. No global table exists, and removal of any face eliminates the unique dependence. Completing unspecified ambient edges arbitrarily gives actual tournaments for all the proper subcollections.

Both square parities are available in face restrictions of maximal quaternionic charts, not arbitrary unconstrained sign patterns. In local axes a,b, for a bilinear exponent (e), the edge sign on x→x+h is ((-1)^{e(x,h)}) up to a direction seed; require (e(a,a)=e(b,b)=1). The directed square product is ((-1)^{e(a,b)+e(b,a)}). Pull back the anisotropic binary two-plane along a surjective linear quotient sending a,b to distinct nonzero vectors to get the odd square; send both to the same nonzero vector, and use another ambient direction for surjectivity, to get the even square. Relative to any fixed reference edge orientation these still give both face signs. For dimension d≥3, taking (L=2^{d-2}-1) gives (2^d-2) faces and no smaller certificate in that instance.

This finite test complements the [Chowla proof's shared product projection](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Direct/Fiber.lean) and [Deninger's distinction between a period and its return map](https://arxiv.org/html/2301.11643v1#S3): the cycle relation is a mark on one common carrier, invisible in every proper subcollection, not an arithmetic return map or a proof of descent.

## Historical transfers

- [The staircase tiling picture](https://github.com/eliottcassidy2000/math/blob/3a5a993ae67be7d3c9f200a37c21310a0f067d7e/03-artifacts/explainers/08-tiling-picture.md): each local board uses physical edge marks; compatibility is imposed on the shared edges, not merely on tiling counts.
- [Quadratic class-rank certificate audit](https://github.com/eliottcassidy2000/math/blob/93da9b7b85758fea49e44d76f32d082f193807ef/07-reflections/imaginary-quadratic-class-rank-source-data-and-certificate-audit-s6read-20260824.md): passing smaller checks is not a certificate for the claimed global object. Here the unique missing check is the closed-surface parity.
- [Prime tournament cycle-index ledger](https://github.com/eliottcassidy2000/math/blob/27ba4afa6a1435015f8821b8be1ac29280cae403/01-canon/theorems/THM-4816-prime-cycle-index-tower-order-eleven-twelve-thirteen-types-from-non-rigid-primes-and-the-ledger.md): distinguish abstract local symmetry types from a labeled realization. The prism proof first pins physical edges and only then uses the face symmetries.
