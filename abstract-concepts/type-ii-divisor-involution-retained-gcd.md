# Type II divisor inversion and a retained gcd

**Carrier.** A primitive terminal pair at a fixed row becomes a divisor of the square of the row index. Inversion swaps the small and large halves, and inverts the programmed prime residue. The residue map can identify two distinct valuation addresses.

**Mark.** Express the two small divisors as a common factor A times coprime factors u and v. The terminal collision then retains a common jump B: the large divisors carry A+BD, where D is the row modulus, instead of A.

**Move and obstruction.** Compare this with the [divisor-symmetry card](../concepts/divisor-symmetry-unit-quotient/README.md): a quotient can hide the exchanged places. Here a residue can hide A. Since A+BD divides the square of the row index, it is bounded by the square of its gcd with the row index. This forces A > √D for a noncanonical collision. On a fresh prime lane the two small factors cannot coincide, which gives a further row-size cutoff. [Proof and Pell example](https://github.com/eliottcassidy2000/math/blob/cfd3efbd1d1419a0d4221192991bb67cceec602b/research/erdos_straus_noncanonical_terminal_collision_gcd_threshold_20261214.md).

**Scope.** The involution and gcd bound count distinguishable congruence extensions of one prescribed prefix. They neither imply a collision frequency law nor prove Erdős–Straus.
