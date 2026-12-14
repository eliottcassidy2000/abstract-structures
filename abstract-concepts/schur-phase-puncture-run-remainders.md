# Punctured phase packets and run remainders

- **Carrier:** [paired relative-phase sheets](schur-relative-phase-sheets-and-cubic-transversals.md), with required absorptions marked at individual columns. Three-phase stagger operations cannot cross a removed column.
- **Invariant:** each internal triple uses one cell per column color mod 3. If the marks leave runs L_i, the exact optimum is number of absorbed columns plus 2 Σ floor(L_i/3). The unmarked circle is different: there need not be a globally consistent three-coloring across its closure.
- **Failure test:** forcing one absorption costs one triple exactly when 3 divides the phase length, in this template. Literal Schur relations at 511 recover the missing triple. Therefore the obstruction belongs to the operator bank, not the carrier.
- **Transfer:** in the [Gilbreath disjoint-cover problem](gilbreath-disjoint-triangles-odd-phase-colors.md), test whether an allowed cut removes a common color resource from all dependent pieces. The exact packet bound does not supply such a residue-color invariant for prime-gap differences.

[Proof and literal counterexample](https://github.com/eliottcassidy2000/math/commit/ccd11a1579b89181bfccb11c4d50ac3a2e36f77a)
