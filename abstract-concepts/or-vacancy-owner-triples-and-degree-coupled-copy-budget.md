# Exact OR vacancy: pair repairs spend an owner's degree budget

Start from the [singleton-owner tournament](https://github.com/eliottcassidy2000/math/commit/bdd80459db0021bbb4efcd629114b9c6e34588ca). The original arrow board need not be a tournament: a pair can be excluded in both directions. Keep both marks, select one direction only for counting, and remember a second mark as a repair cost.

If d_i is the selected indegree and t_i counts mutually excluded pairs on outgoing selected arcs, the extra reverse marks consume coordinate i's negative literal budget, so d_i+t_i≤C. A repaired pair can cover at most d_i cyclic triples when its selected arc leaves i. Any other cyclic triple outside the original singleton cubes needs a positive triple mask. Thus the quadratic indegree moment controls both the defect count and the repair capacity, with opposite charges of different size.

The result is an exact finite lower bound with asymptotic coefficient 7/12, instead of 1/2, for the maximum copies per bit in a one-prime exact OR vacancy bonus. It already excludes budget 5 at ten bits. This bounds a fully disjoint subcube partition, not mere Boolean OR threshold recognition. [Proof](https://github.com/eliottcassidy2000/math/blob/470674622f3e7715e5ec42bf2f2fd8a29db8570f/research/gilbreath_exact_or_switch_copy_budget_seven_twelfths_20261213.md).
