# Sparse coordinate covers cannot hide rank for free

A matrix with support matching k, rank r and N nonzeros satisfies N ≥ (2q+1)k−q(q+1)r for q=⌊k/r⌋. Equality forces balanced square rank-one blocks. Match first, then select sites preceding all of their outgoing neighbors in a random order: the selected minor is triangular. This differs from the [acyclic overlap graph](gilbreath-mixed-carry-matching-rank-and-actual-four-by-four-prime-grid.md), which forces equality of rank and matching on the whole support. The bound applies to Pascal endpoint counts at fixed origin on a named no-wrap strip, not to arbitrary coupled masks or prime realization.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/149e8f7527880a1c12746d170ec135a5e26474e4/research/ramanujan-gilbreath-pascal-cover-sharp-sparsity-budget.md).
