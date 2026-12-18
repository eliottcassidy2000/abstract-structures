# Two-band phase population transfer

**Use this when:** a path keeps its normalized logarithmic phase but switches between two dyadic bands, and a single named itinerary no longer suffices.

**Move:** Keep a population vector indexed by the two bands. In a fixed ideal phase cell, a one-step reverse suffix increment of 1 acts by a unipotent triangular matrix, and an increment of 2 acts by the all-ones matrix. Consecutive all-ones steps contribute a factor two; inserting the isolated triangular step between them contributes a factor three. Integrate the resulting multiplicity against terminal interval length in physical coordinates, not logarithmic coordinates.

**Transfer:** The affine phase compiler only shifts the cell boundaries slightly. Each affine halving word supplies one terminal progression. Deleting sources divisible by three thins that progression. At depth 40 this gives a width coefficient below 7.15e-10, with a separate finite endpoint term. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/b49bbbbab7819d4ce4f521933b54032747290cfd/research/collatz-two-band-phase-transfer-sharp-chart-growth.md).

**Failure boundary:** Real chart multiplicity is not the number of actual integer orbits, and the width term is not the full population bound. A least counting shift for one word need not survive pooling. See [the marked seam quasiperiod](https://github.com/eliottcassidy2000/abstract-structures/blob/6bd287b29aa9328b59272906bcae3ea2b03ee41f/concepts/cross-fold-seams/collatz-growing-seam-least-quasiperiod.md). Retain endpoint residues to test cancellation in a pooled count.
