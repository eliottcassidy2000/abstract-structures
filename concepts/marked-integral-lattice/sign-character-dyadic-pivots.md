# Adaptive sign pivots: how many halves survive integral gluing?

**Object.** One H-stable integral lattice and its r marked rational character spaces, for elementary abelian 2-group H. Count distinct characters, not their dimensions.

**Operation.** Isolate a marked sign by successively applying (I±h)/2, retaining only characters with the marked answer. At each step some test leaves at most half of the surviving choices. The denominators multiply; the target stays fixed at every stage.

**Exact boundary.** The exponent of the integral quotient by the sum of the axis intersections divides 2^floor(log₂ r), and that worst case is attained. At r=2^k, only an affine binary cube can force the full denominator. A noncube admits a strictly better first cut. A Walsh lattice verifies exactness on the cube. For 2–7 characters the budget is two on affinely independent sets and four on dependent sets.

**First useful contrast.** Three distinct characters need at most halves; four distinct characters need quarters only if they form an affine plane. This sharpens the triangle-versus-tetrahedron comparison: a four-sign simplex still needs only halves. In the three distinct rank-one sign case the only translation gluing shapes, up to renaming axes, are no gluing, a weight-two line, a weight-three line, and the even-weight plane.

**Transfer and scope.** [Proof and paper section map](https://github.com/eliottcassidy2000/math/blob/611f0fc523fe5d4082a93ea1eccf87defd37255e/research/erdos-sign-character-gluing-sharp-dyadic-budget.md). This is the joint-denominator version of [adaptive pivot charging](../adaptive-pivot-charging/README.md): retain the genuine directions and spend the next read only on unresolved ones. Translation gluing is not the full affine cocycle, and the result does not give a finite-table automorphism-tower compiler.
