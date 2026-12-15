# Restrict literal support before reducing the lattice

**Input.** An invertible integral comparison X with reciprocal matrix Y and XY=p^N I, plus a marked subset of outputs.

**Move.** Require the change z to be literally zero on unmarked coordinates. Test Yz≡0 mod p^N before computing the retained layer. Rows of Y with the same direction can be compressed, but only after keeping the minimum valuation of a row in that direction.

**Exact example.** On the order-p angular layer of ∏ C_(p^a_i), that minimum is max{a_i:v_i≠0}−1. A rank-two unequal-depth block has one exceptional seam on its short axis. A full matrix may see unit digits in that layer even though no nonzero unit-digit correction may be confined there. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/6aab287230dac60997f7d25727eef57e201fa9b7/research/scalar-angular-order-p-supported-seam.md).

**Adjacent cards.** [Rule 90 integral ledgers](./rule90-three-integral-ledgers.md) separate a visible parity trace from an integral carry; [Gauss atlas](../gauss-atlas.md) separates overlap marks and the determinant budget. A finite scalar test is not a projective source lift.