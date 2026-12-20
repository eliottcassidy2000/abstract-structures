# Odd self-converse tournament switching classes typically have a unique reversing witness

[Euler's asymptotic count](https://github.com/eliottcassidy2000/math/blob/6c54858c94a72fe87f2ed942b726d050d2c7b866/research/euler-tournament-switching-converse-dominant-cycle-asymptotics.md) gives the dominant converse cycle type but leaves uniqueness open. For odd n, almost every self-converse switching-isomorphism class has trivial ordinary stabilizer, and hence **exactly one** converse permutation. The proof conditions on a fixed converse involution and prices a second one by pair orbits of a dihedral action. No claim is made here for even n.

## From another witness to an odd dihedral action

On odd n the ordinary switching stabilizer has odd order. In fact an ordinary involution would have a fixed vertex, and normalization at that vertex would turn it into an ordinary tournament automorphism on the other vertices. Such an involution cannot move a pair into its reversed pair. Thus there are no ordinary involutions, and Cauchy's theorem applies. The extended stabilizer of a self-converse class has twice the ordinary order, so it contains a converse involution τ. By the [exact converse cycle test](https://github.com/eliottcassidy2000/math/blob/c61ce8f43118aea1f09e3c901246f4a327f628ad/research/tournament-switching-converse-cycle-types-and-first-chiral-pair.md), τ fixes exactly one vertex.

Suppose the class has another converse involution. Their product has odd order >1. Take an odd prime-order power g, of order ℓ, so τgτ=g⁻¹. Each g-cycle fixed setwise by τ is an odd cycle with a reflection on it and contributes exactly one fixed vertex of τ. Hence exactly one g-cycle is unpaired by τ; all others are paired. This single unpaired cycle is the gauge anchor.

## Count joint lifts, not only ordinary fixed boards

Encode all orientations as an affine binary space with one coordinate per unordered pair. Switches form the cut subspace C, identified with binary vertex labels modulo the global constant. An invariant switching class under g has a g-fixed representative: take the odd affine sum of all its g translates, which are in the same class. The invariant cut space C^g consists of labels constant on each g-cycle modulo constants, by the same odd averaging.

On this g-fixed affine space, let τ act with reversal. If it fixes a switching class, the difference from its representative is a τ-invariant gauge in C^g, since the reversing action squares to one. Normalize the gauge label to zero on the one unpaired g-cycle. The remaining labels are in transposition blocks, so every τ-invariant gauge is of the form b+τb. Adjusting the representative by b therefore makes it actually fixed by the reversing action. This is the [atlas tree-gauge idea](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) applied to the cycle quotient, including the unique fixed mark.

Let c be the number of g-cycles, s its support size and m=(n−1)/2. Fixed representatives have at most one bit per unordered-pair orbit under D_(2ℓ)=<g,τ>: opposite orientations are transported around the orbit and a closing sign can only discard choices. The projection to switching classes divides the count by 2^((c−1)/2), the exact number of invariant gauges. Thus the number of joint classes is at most 2^(E_D−(c−1)/2).

## Conditional probability and transfer to unlabelled classes

Write N=binom(n,2). Every nonidentity rotation of D_(2ℓ) fixes precisely binom(n−s,2) unordered pairs; every reflection fixes m. Burnside gives

    E_D = [N+(ℓ−1) binom(n−s,2)+ℓm]/(2ℓ).

The τ-only pair orbit count is (N+m)/2 and its class count is exactly 2^(m²), by the converse cycle formula. The relative exponent loss in joint classes is at least

    (ℓ−1)/(2ℓ)·[N−binom(n−s,2)] − (n−c)/2
      ≥ s(n−1)/6 − s/2.

There are at most n^s permutations with support s. A union bound over s≥3 gives o(1) probability of a second converse involution under uniform choice of τ-fixed labeled class. The bound is uniform in τ.

Every unlabelled self-converse class supplies exactly n! incidences when all converse permutations are counted, as in Euler's proof. Almost all such incidences are involutions. Any class with more than one converse involution contributes only bad involution incidences, so the conditional bound shows its class fraction is o(1). For a remaining class, write its ordinary stabilizer as A. Its unique converse involution is central in the extended stabilizer (all conjugates are still converse involutions), so none of its other |A|−1 converse permutations is an involution. If |A|>1, odd order forces |A|≥3, and at least 2/3 of its incidences are non-involutions. Those incidences have vanishing fraction by Euler. Thus |A|=1 in a 1−o(1) fraction of odd self-converse classes, completing uniqueness of the whole reversing coset, not just uniqueness among involutions.
