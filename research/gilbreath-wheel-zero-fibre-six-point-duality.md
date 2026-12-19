# The zero-payment 2/6 wheel fibre and its actual six-point duality

Start with [the archived consecutive-prime witness](https://github.com/eliottcassidy2000/math/blob/232ea7813ece4c25ebaccac1d43f5c95b3f855eb/05-knowledge/results/nim39_fraction_dynamics_20261210/GILBREATH-WHEEL-FRONTS.md). Keep its old prime offsets A=(0,2,12,14,18,20,24) and prepend an ordinary gap 2y. Its old half-gaps are (1,5,1,2,1,2), with depth-five apex 3. The other depth-five parent comes from (y,1,5,1,2,1). Successive left-edge folds through 1,4,0,3,0 give, for y≥1,

    payment sibling G(y) = ||y−5|−3|.

Thus the zero-payment fibre has exactly two values y=2,8, interchanged by y↦10−y. In the actual mod-3 phase of the old block these give respectively **two holes and six holes**. The new gap at y=2 adds no old-wheel hole, but the eight positions then cover every residue mod 5: their offsets relative to the unchanged old start are −4,0,2,12,14,18,20,24, whose residues contain all five classes. The entire y=2 branch therefore cannot be a prime block above 5, at *any* translation. The y=8 branch is realized by the archived consecutive primes from 18,540,463 through 18,540,503. The extension's half-gaps are (8,1,5,1,2,1,2); its last two rows are (0,3) and (3). This is a literal 2/6 exchange in the unfiltered fibre, not a reversible move on actual prime blocks.

## The six points have two different natural matchings

Use offsets from 18,540,463. The six holes are 4,6,10,12,22,24, the last two inherited from the old interval. Compare:

* Ordered adjacency of hole pairs: (4,6)(10,12)(22,24).
* Arithmetic colors coarse-grained as divisible by 5, divisible by 7, or neither: (12,22)(10,24)(4,6).

The two matchings share exactly the pair (4,6). Their union outside this pair is an alternating four-cycle. The third matching containing (4,6) is (4,6)(10,22)(12,24). Per [Cameron's six-point construction](https://webspace.maths.qmul.ac.uk/p.j.cameron/MTH714U/gn5.pdf#page=8), the six pentads are the six factorizations of the complete graph on these six points into five perfect matchings. Every perfect matching occurs in two pentads. The three matchings containing (4,6) correspond to three *disjoint* pairs of pentads: no two such matchings can occur in the same factorization, because they share an edge. Thus the arithmetic and ordered matchings become two disjoint duads in the outer six-point action, and the third matching gives the complementary duad. The old chronological pair (22,24) is not literally either of these dual pairs. Exhaustive enumeration of the 15 matchings gives six pentads and pairs (1,2),(5,6),(3,4) respectively, if factorization subsets are enumerated lexicographically in the displayed offset order.

If we erase position labels but keep both matchings, the common pair can flip and the alternating cycle has four color-preserving automorphisms, giving (C₂)^3. Keeping the old pair as a set drops the order to four. Keeping its two points individually drops it to two: only the common pair can still swap. A named residue mod 5 (2 versus 4) distinguishes the two common-pair endpoints if we want to restore that bit. These stabilizers are for expressly specified erased geometry; the ordered and numerically labeled prime block itself has no such ambiguity.

## What a group tower actually does

S₂ is abelian; all its inner automorphisms are trivial and Aut(S₂)=1. S₆ is centerless, so every element survives as an inner automorphism, but the inclusion S₆→Aut(S₆) has index two. Its exceptional extra symmetry exchanges the point and pentad realizations (and transposition and triple-transposition types), not six points for two points. Thus the arithmetic fibre reflection is an involution destroyed by the mod-5 filter; the six-point outer comparison instead survives on the fully specified, dual finite geometry. One should not turn a lossy readout into an automorphism-tower loop.

Archive lenses: [Sierpiński prime-named wheel](https://github.com/eliottcassidy2000/math/blob/232ea7813ece4c25ebaccac1d43f5c95b3f855eb/05-knowledge/results/nim39_fraction_dynamics_20261210/GILBREATH-SIERPINSKI-BRIDGES.md) keeps the origin of each deletion; [the six-point seam dictionary](../concepts/cross-fold-seams/README.md) illustrates why one marked incidence changes a quotient; [the frozen incoming-tree comparison](../abstract-concepts/incoming-tree-rigidity-wieferich-boundary.md) likewise separates a reconstruction failure from an actual dynamical symmetry. No claim about a global Gilbreath or Collatz proof.
