# Rotation periods compress repeated packets at a specified prime precision

- **Carrier:** a block of p^e independent interchangeable copies of the same marked production, conditional on the same separator state.
- **Mark:** a tuple of additive charges (such as balance and score), not just the number of occurrences.
- **Move:** rotate the copies. At precision mod p^a all term-choice orbits of size at least p^a vanish.
- **Read:** retain p^min(e,a−1) slots and multiply all their charges by p^max(0,e−a+1). For a tree production, scale the incoming edge by the child slot's multiplicity.
- **Defect:** exact integer counts and mere existence do not descend by this argument; a zero residue can hide actual assignments. Even one repeated binomial requires p^(a−1) slots at precision p^a in this period construction.
- **Composition:** decompose arbitrary counts into base-p digits, then apply the replacement down the production grammar. Identified children are not independent occurrences and cannot be treated as separate slots.

[Forest-score proof, sharpness, and replay](https://github.com/eliottcassidy2000/math/blob/5543c9b6dd87771d473f8cecd279bcdb617eae20/research/erdos600_repeated_forest_prime_power_score_counts_20261214.md). Compare [residue-tree precision](../concepts/residue-tree-precision/README.md) and the [erased-dyadic borrow ledger](https://github.com/eliottcassidy2000/math/blob/a0dca28c7bb0eb0104a46f222d5192395a0fcb3d/05-knowledge/results/heraclitus_dyadic_erasure_prime_exponent_cap_zero_sum_digits_20261211.md): precision is an explicit resource; here the cost is the longest live rotation period, not the number of borrow positions.

**Non-independent periodic carriers.** For a rational transfer series, the [linear-pole Cartier decoder](https://github.com/eliottcassidy2000/math/blob/58c6b4d57947ef658071dfeb126a1eb2fe19ba38/research/erdos600_periodic_cartier_linear_pole_precision_20261214.md) keeps a separate layer p^v P_v/Q^(v+1) instead of identifying repeated state paths. It pays for each extra pole order with a p-adic digit. The retained denominator power is linear, not exponential, in requested precision. Rotation of independent packets is not needed for this transfer-series argument.
