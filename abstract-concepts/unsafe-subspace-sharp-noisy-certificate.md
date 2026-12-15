# An unsafe subspace fixes the noise price of a reference certificate

**Carrier.** Parity differences from a specified safe reference. A difference is unsafe if some magnitude completion with that parity defeats the target. This existential projection must be made before pricing parity reads.

**Two matching witnesses.** A clean r-dimensional linear quotient whose kernel contains no unsafe difference lets us encode the quotient by a length-N binary linear code of dimension r. Conversely an r-dimensional subspace whose every nonzero difference is unsafe forces any fixed linear observer under faults to restrict to a dimension-r code. If both witnesses exist, the exact price at distance 2e+s+1 is the shortest binary linear code with that dimension and distance. A code for finding the reference is not necessarily a code for deciding every candidate.

**Exact example.** In [two late Gilbreath cones](https://github.com/eliottcassidy2000/math/blob/dd1732d18d24f1bb846417184cd0b9a8e027a4ba/research/weil_gilbreath_248_gap_two_cooling_cones_fault_price.md), one unsafe left vector and an unsafe triangle on the right form a rank-three witness because the capped completion regions are independent. The clean three-bit quotient matches it. The price at distance D is D+ceil(D/2)+ceil(D/4); among distinct masks, the exact first prices are 3,4,6,7. On the consecutive-prime fixture the input cap was supplied, not certified by these reads.

**Not retained.** An adaptive tree can choose queries based on replies. A constrained source can also correlate the two completion regions, voiding the unsafe-product witness. These are different from the choice between fixed and adaptive observers in [quadratic reads](adaptive-quadratic-reads-symplectic-rank-and-leaf-divisibility.md).
