# Movable parity marks and even-correction lifts

**Carrier:** integral column maps A (exact affine marks) and B (another named readout modulo two). Suppose the exact target lattice of A is saturated and identified with its free output coordinates.

**Operation:** first solve the shared mod-two problem for the occupancy marks and every named phase bit, placing the parity defects where the tight traces need them. If a representative x gives A x congruent to y modulo two, solve the integer problem A z=(y−A x)/2. Then x+2z gives y exactly under A and retains B x modulo two. Saturation is needed precisely at the division-and-lift step, not to obtain the mod-two pattern.

**Witness:** at the 169-slot Fermat occupancy, four independently movable flips in phase classes 4, 7, 8, 11 (mod 12) have invariant syndromes within their classes. Both exceptional bits can be placed in any of 105×105 positions, with a single shared all-phase parity and a signed coefficient lift matching the two exact traces and all 24 occupancies. Other named trace orbits still need quantitative feasible distances. Positivity and physical 0–1 slots have *not* been recovered. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/5de6cf7845c2e44b93758ca83acd56fba3e2d650/research/fermat_mixed_169_all_spike_placements_signed_parity_gluing_20261214.md).
