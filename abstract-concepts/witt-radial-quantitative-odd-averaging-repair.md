# Quantitative odd averaging for non-nearest Witt repairs

[Weil's odd projection](https://github.com/eliottcassidy2000/math/blob/f703a0f735d6a707f6bab150f6bf45e92e6e0567/research/weil-project11-radial-nearest-averaging-and-clockless-census.md) preserves degree and all nearest radial repairs. For a non-nearest repair there is still an exact quantitative comparison. Let E_* be the unrestricted edit optimum for one pinned Frobenius-invariant palette; let E_d and E_d^F be the optima at Boolean degree ≤d without and with Frobenius, respectively. At every odd clock order m,

    E_* + (E_d^F−E_*)/m ≤ E_d ≤ E_d^F.

In particular the [quartic F₃₂ census](https://github.com/eliottcassidy2000/math/blob/3def9827f0d08136cbc002038545e55084493608/research/hadamard-radial-quartic-repair-exact-syndrome.md) forces a non-Frobenius quartic repair to make at least **502** edits on the best palettes. The palettes with invariant quartic optimum 520 and unrestricted optimum 500 need at least 504. This is a lower bound, not a claim of sharp clockless cost.

## The local edit deficit is a metric on two bits, with zero directions allowed

Fix a maximizing correction value b of one square. Let w(a) be the excess number of label changes if one uses b+a, so w(0)=0. The possible triples of nonzero w values, up to order, are

    (4,4,4), (2,3,3), (0,2,2), (1,1,2), (0,0,0).

These correspond to label partitions 4, 3+1, 2+2, 2+1+1, and 1+1+1+1. Every triple obeys the triangle inequalities. Equivalently, w is a nonnegative linear combination of the three indicator tests [ℓ(a)=1] for nonzero binary linear characters ℓ: the three coefficients are half the pairwise sums minus the remaining value, assigned to the character vanishing at that remaining label. For the 2+1+1 pattern this representation explains why choosing any locally permitted low-cost value need not survive odd averaging: there are two independent unit tests, and their parity violations can accumulate.

## Projection bound and exact equality test

Use the coordinatewise trace splitting of the two pinned translations, as in Weil. On a Frobenius orbit of quotient squares of length j|m, use the same b at every square, and write the correction differences as a₁,...,aⱼ. Since m/j and j are both odd, the Reynolds projection uses b+XOR_i aᵢ on the entire orbit. Its excess there is exactly

    j Σ_ℓ c_ℓ [number of i with ℓ(aᵢ)=1 is odd].

The initial excess on the orbit is Σ_ℓ c_ℓ·number of those i. Thus the projection increases excess by a factor of at most j, and hence at most m in total. This bound is tight for the projection itself: in an orbit of full length with a positive-cost label, use that label at exactly one square and a fixed majority at all others. Equality on an orbit occurs exactly when every positive-weight test is violated at most once. Projection keeps pins, both translations and the degree cap. The invariant class is a subset of the clockless class, proving the other inequality.

The local counting distinction is the same one emphasized by the [observation/gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): compatibility of the zero-error sets does not force compatibility at positive cost. The factor controls what the odd projection costs; an optimized clockless repair may do better, and its exact near-optimal profile is still open.
