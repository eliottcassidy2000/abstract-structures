# Low-rank dyadic repair via Frobenius parity blocks

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/af4378c7b28f9b615c6be04eb3a49f80b2146a87/research/ramanujan_tate_dyadic_low_rank_parity_and_noise_20261214.md)

**Objects.** Known target reduction T of rank at most r, and an alternating top-digit difference [X,T] in ambient rank g. Its rank is at most 2r. A trace-linearized operator has reflected coefficients, so reading its first r nonconstant Frobenius coefficients erases both ends of the possible support. A nonzero residual polynomial would have rank at least 2r+2 by the root bound. Thus rg fixed binary parities suffice below half rank (e.g. 12 at g=6,r=2 instead of 15 edges).

**Noise.** For rank-one targets one erasure costs exactly g+1 universal fixed parities. One lie can be handled by a shortened Hamming code on the g-bit output. In odd rank every mask has some radical vector, so some target fiber has a constant coordinate and its punctured Hamming bound almost always matches the upper price. Rank seven needs 11; rank five is settled at 9 by the [concurrent certificate](https://github.com/eliottcassidy2000/math/commit/d865003da009a00709cc63d5d77ee891b10308ca).

**Distinction.** These are fixed linear reads of matrix bits in the linked frame, not target-aware edge comparisons, dot products of named transported points, or additional linked charts. For r>1 the bank is a sufficient rank-code construction, not an optimality claim.
