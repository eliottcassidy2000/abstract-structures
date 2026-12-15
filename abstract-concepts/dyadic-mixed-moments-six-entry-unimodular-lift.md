# Mixed dyadic moment lifts use six entries, not a lookup table

[Proof, constructive solve, and sharp five-entry counterexample](https://github.com/eliottcassidy2000/math/blob/f90779e78a343fd982c2b885443341520f17aa12/research/weil_roth_dyadic_moment_mixed_parity_without_table.md).

**Carrier:** n dyadic entries with exactly m odd, 1≤m<n; retain their first three joint power sums (Z,W,U). For n≥6 the exact conditions are Z≡U≡m mod 2 and W−2(Z−U)≡m mod 8. Choose mod-four types, normalize the three joint quantities, and use a unit-Jacobian solve on three distinct types. The value matrix and Jacobian differ by one row addition mod 2.

**Boundary:** at n=5, with one odd, (1,9,5) mod 32 satisfies the displayed congruences but is impossible. At n=8 this replaces the mixed branch of the named slip decoder including construction; the singular equal-parity recursion remains. At n≥9 all equal-parity triples have mixed representations. This is not a distribution law for prime-derived sequences or a terminal witness.
