# Complementary levels price restricted Rule 30 banks

- **Carrier:** eight marked phase registers; register parity and physical spatial parity are different.
- **Move:** with one offered spatial parity, assign levels forward at even registers and backward at odd registers. Each level is a cover of the register cycle.
- **Read:** four cells in a level iff a whole alternating class is available, else five. With adjacent capacity sums at least h, the exact count is 4h+max(0,h−E−O), with E and O the two class minima. Individual prices are ranked so that each layer uses different physical cells.
- **Mixed-sign exception:** if only the four alternate registers are offered, the eight possible feasible sign patterns force h cells each: all one sign or two of each. Larger banks cannot rescue an infeasible pattern.
- **Scope:** pure-phase pair-free separation only.

[Proof and 26,244 exact checks](https://github.com/eliottcassidy2000/math/blob/6c717cc041babb1ea41d546f1bce51675a02b65f/research/rule30_pair_free_capacities_exact_two_resource_cuts_20261213.md).
