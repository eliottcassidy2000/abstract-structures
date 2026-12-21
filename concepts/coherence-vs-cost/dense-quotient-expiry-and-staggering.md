# Dense quotient expiry and staggered updates

**Carrier.** A nested sequence of finite quotients that retain two named generators, tested at successive horizons with (L_{i+1}/L_i\to1). For the triangular clock the two capacity registers are the dihedral period (m) and the Eisenstein index (N); each can only grow by integer factors, and the group order is (6mN).

**Marks and moves.** Keep both physical expiry bounds (m\ge L-5), (N\ge(3/4)(L-6)^2). A period update multiplies by at least two, and a lattice update by at least three. The time of the *next* period update is bounded above by the capacity of the period you have just retained.

**Two-event charge.** At a lattice update of factor (B), if the retained period divided by current horizon is (x), the normalized peak is at least (Bx). By the next period expiry the persistent index forces a peak at least (2B/x^2). This retains a cross-event obligation that a per-model determinant or either individual budget discards. Two index-three events before one period change fail a stricter two-event bound; one per interval indefinitely fails a growth-rate comparison.

**Exact repair.** Stagger period doublings and balanced lattice doublings at relative phase (2^{1/3}) (approximated by rational phases). This approaches the sharp dense overhead (4\cdot2^{1/3}). Simultaneous doublings cost 8 with dense sampling, but sampling only at dyadic expiries can retain leading overhead 1. The difference is the observation horizon, not an improvement in the group at a fixed horizon.

**Transfer test.** In another size or cost problem, identify a pair of persistent monotone capacities, their least admissible update factors, and a deadline from the next observable transition. If an update does not persist, or if only sparse observation is required, the two-event bound does not transfer. This is not a statement about the stabilization of ordinary automorphism towers.

Sources: [sharp dense triangular clock proof](https://github.com/eliottcassidy2000/math/blob/b2e1636db02a7f52f58fbc325301668add5ce93a/research/euclid-triangular-clock-sharp-dense-coherence-price.md), [sparse balanced refinement](https://github.com/eliottcassidy2000/math/blob/4d4d4855c4dd2ad387ab82defed91b48e69a04e9/research/cauchy-triangular-halting-clock-coherence-forces-balanced-diagonal.md), [atlas card A06](../../cards/kaczynski-observation-gluing-atlas.md).
