# Canonical stabilization versus type repetition

**Aliases:** inner-map stabilization, abstract Aut loop, direct-limit collapse.

**Carrier:** Groups with transition i_G:G→Aut(G) given by inner conjugation. The isomorphism-type graph erases i_G; the canonical tower keeps it, including its kernel Z(G).

**Operation:** Iterate Aut at successors and take the canonical direct limit at a limit stage. Restricting only the types is a different operation: an isomorphism G≅Aut(G) need not be the canonical arrow.

**Exact counterexample:** Let A=AGL(1,11) and G=C₂×A. The affine factor is complete and its only nontrivial C₂ character is the square class of the multiplier. Thus Aut(G)≅C₂×A by pairing that shear bit with the inner coordinate. In these coordinates i_G is (e,a)↦(0,a). The type is constant from the start, but the canonical maps are never isomorphisms at finite stages, and their direct limit is A. The same G occurs in the ordinary tower of a zero-holonomy three-shore Paley tournament; adjoining converse maps changes the tower.

**Scope:** This example concerns a one-step type loop, not a loop of isomorphism types of length >1. A proposed Collatz dictionary must specify which transitions it preserves and separately address nonperiodic divergence.

[Proof and Paley example](https://github.com/eliottcassidy2000/math/blob/ce9f3e57d35173a55f0ee63af0ce41806d579db5/research/heraclitus-paley-carousel-ordinary-signed-actual-towers.md).
