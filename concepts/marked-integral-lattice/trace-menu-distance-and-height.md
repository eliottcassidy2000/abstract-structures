# Trace compression: distinguish menu length, fault distance, and height

**Input:** a finite-separable coefficient chart, a fixed basis, and the nonzero leading residue vectors at the irreducibles of a ground denominator or signed ideal.

**Operator:** for each row apply the trace functional in the marked dual basis. A single good row avoids every annihilator. A joint bank only requires separate surviving rows at each factor; with errors and erasures this is exactly the distance of the row matrix as a linear code. The divisor decoder is an order statistic across whole reports.

**Sharp tests:** [fixed menus and binary 3-to-5 fault jump](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d32c7032271ca2c6c8c38d1593f47254db3f4ff6/sources/project04-denominator-trace-two-fixed-menu-budgets.md); [one primitive row with local congruence marks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94a11f8e1461393aa123ff21eb9bce768db8a665/sources/project04-one-trace-primitive-height-with-local-marks.md); [signed paired trace retaining the first coordinate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5bbd4a9185f9d541673624f78ac58c97ffc6baad/sources/project04-paired-signed-ideal-low-height-marked-first-trace.md).

**Transfer:** one trusted read moves all remaining residues into a common kernel. Optimize the new read in that *same* quotient rather than normalizing each place separately; the saving is one dimension in the electrical/coding bank and in the primitive height exponent. A field change does not independently change the rank of a fixed probe matrix.

**Boundary:** coefficient height does not bound the trace-dual basis or the actual divisor arithmetic height. No Frobenius descent is implied.

**All shared ranks:** [the complete fixed-mark exponent and congruence/fault law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ead855aca94c956e8435a0ea954fb3af546fdcc8/sources/project04-joint-trace-height-complete-grassmannian-and-fault-law.md) count short bases on both sides of the rational Grassmannian. A bad polar vector fixes one normal-space direction, costing a factor (R^d) in the candidate count. A fixed prime bank preserves the exponent through simultaneous inverse-image tests; an outer error code changes only the effective read rank.
