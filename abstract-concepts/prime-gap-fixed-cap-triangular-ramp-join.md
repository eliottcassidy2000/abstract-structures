# Fixed-cap triangular ramp join

**Carrier.** Positive half-gap cones capped at an already chosen H. The word H,1,2,…,J,…,2,1 has height H−2 at every depth from two through 2J−1. Its only large first-row difference is at the first edge; all later first-row entries are 1.

**Joint read.** The two ramp offsets lie in H+T and H+J²−T, where T is the triangular-residue set; the extra origin is a single marked site. To miss a common residue modulo an odd prime, use two nonsquares summing to 8J²+2. For q≥11 the two sides jointly leave at least two misses, enough to absorb the marked origin. The small-prime conditions are indexed by H and J modulo 105.

**Exact scope.** For every H≥9 with H≠1 mod 3, the turn may retreat at most seven steps from H. The all-prime-admissible depth is therefore at least 2H−15 in this family. This is not proof of actual consecutive prime realization. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/1978406a8cccfc3ab6f0432ffe61d23859e1c90e/research/littlewood-gilbreath-fixed-cap-doubled-triangular-ramp.md).

**Contrast.** At the next higher height H−1, if 3 divides H, all-prime admissibility forces a single short gap and the [one-defect Lucas cutoff](https://github.com/eliottcassidy2000/math/blob/82e094bfde915b01dcee44c0c3f242aa1fa53225/research/littlewood-gilbreath-top-height-one-defect-exact-cutoff.md). A one-unit change in the target can replace the primorial obstruction by an explicit linearly long walk. For a third traversal, the drift J²−1 changes the residue overlap; another passing pair of ramps does not suffice to guarantee a joint pass.
