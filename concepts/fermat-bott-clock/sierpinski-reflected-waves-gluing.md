# Sierpiński clock: a pair of readable waves need not split the state

Start with the width-36 Selfridge covering clock and the single-lane Rule 90 comparison. Replace the scalar update with the reversible, reflection-symmetric recurrence `(u,v) ↦ ((x+x⁻¹)u+v,u)` on a cyclic ring over F₂.

**Readout.** The pair `u+x⁻¹v, u+xv` moves at velocities +1 and −1. It gives all seven named Selfridge congruences at width 36, without a second external clock.

**Gluing.** A pair is attainable exactly when its difference has zero parity sum in every component of the step-two graph. There are two component tests at even widths, one at odd widths. The same number of bits of the original state is invisible under the readout. At odd width N the two observed waves return after N steps but the state returns after 2N. Readout and state update are thus genuinely different data, even with two exact chart equations.

**Obstruction.** A reflection-symmetric scalar F₂ rule on a ring with odd part a power of 3 cannot carry any 3-primary periodic factor, regardless of radius. This is a local encoding result, not a new minimality claim for 78557.

[Proof, earlier atlas references, paper crosswalk, and replay](https://github.com/eliottcassidy2000/math/blob/d3a5962756a2c069bdb3010e214a0679c7c32c0e/research/cauchy-sierpinski-reflection-symmetric-two-track-cover-clock.md).
