# The octavic reciprocal quotient has a sharp but unattained lower height offset

Let W be nonzero algebraic, β=W+2/W, X+X⁻¹=2/W−2, Y+Y⁻¹=W−2, and P=[X²:X⁻²:−2Y²/W²:−2Y⁻²/W²]. Then
```
h(P) > h(β) − (3/2) log 2.
```
The constant cannot be improved, even with β rational and W of degree exactly two. On **rational W** the strict lower bound improves to `h(P)>h(β)−log 2`, and this constant too is best possible. Neither infimum is attained. There is no height bound on the generic address, and this is not a new formal Lean proof or an absolute-shtuka construction.

The input is the [reciprocal companion and finite-place spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md), whose projective tuple comes from [original M38354, lines 12–17](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L17). This is distinct from the [extremal offset against 2h(W)](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73cc1b154328ebec3e247b239fd602bd9d9d2f41/sources/ramanujan-octavic-height-extremizers-20261216.md).

## Why equality is impossible

Multiply the coordinates by W and remove their minus signs; the maximum of the resulting four local norms is ρ. This common projective scale cancels in the global sum. At infinity, the two pair-products are W² and 4/W², so ρ≥max(|W|,|2/W|), which is at least √2 and at least |β|/2. The ratio ρ/max(1,|β|) is therefore at least 1/2. Equality requires W and 2/W to have the same argument and the same modulus, hence W=±√2. At the negative value the two coordinates in each pair sum to 2β−8, whose magnitude exceeds 2√2, so equality fails. At the positive value both X and Y lie on the unit circle and equality does hold *locally*. A global equality would require W=+√2 at all archimedean embeddings, impossible since √2 has the other conjugate −√2.

At any finite place the input gives ρ=max(|β|,√|2|). The ratio is one outside 2 and at least √|2| above 2. All dyadic places together can therefore subtract at most (log 2)/2. For rational W, the two dyadic valuations of W and 2/W are u and 1−u with u an integer. They differ and their minimum is nonpositive, so |β|₂≥1 and even the dyadic ratio is one. Summing proves both strict bounds.

## Approaching the two constants

Choose rational β=2a/p just above 2√2, where p is a growing odd prime and a=ceil(√2 p), coprime to p for large p. Let W solve W²−βW+2=0. Both real roots are positive and tend to √2. The roots have 2-adic valuation 1/2, since v₂(β)≥1 and the Newton polygon joins (0,1) to (2,0); hence W is quadratic and no rational root is possible. At 2 the ratio is exactly 2^(−1/2); at all odd places it is 1. Eventually both real roots lie in [1/2,4], so all X,Y in these embeddings have modulus 1. At each embedding ρ is the larger root (the two values of W swap), and the exact offset is
```
h(P)−h(β) = −(3/2) log 2 + log(1 + sqrt(1−8/β²)).
```
This tends to the claimed unattained infimum, with h(β) tending to infinity. For the rational-W bound, take positive rational W tending to √2 from above; the local archimedean ratio tends to 1/2 and every finite ratio stays one.

## Three historical mechanisms

- [Elliptic halving and the gap-five packet](https://github.com/eliottcassidy2000/math/blob/97b1eae34335066a4026a84b6443b2937ebbe955/01-canon/theorems/THM-5106-gap-five-minimal-denominator-and-exact-elliptic-halving-depth.md): different positivity chambers survive different rational maps, even on the same elliptic point. Here the positive and negative conjugates of a locally optimal address live in different height chambers.
- [Two-port visit kernels](https://github.com/eliottcassidy2000/math/blob/bdb2f8edd8d7f82d42b9cefa2d0eed0e35b8c6b7/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md): the two marked ports produce one bilinear transfer, retaining cross-terms that separate evaluations miss. Here two pair-products control one local maximum, while the global comparison asks that all local equalities hold at once.
- [Dynkin plumbing determinant controls](https://github.com/eliottcassidy2000/math/blob/0bc10c71d65234987c66d30988d7b78f00baf506/05-knowledge/results/trees5_dynkin_kervaire_milnor_20261005.out): the order of a finite homology group can survive a scalar determinant without identifying the marked plumbing. Here the quotient height is invariant under reciprocal relabeling, but ramification of the address changes the best offset by half a dyadic unit.
