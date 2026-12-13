# Round the surcharge, not each noisy-read segment

- **Carrier:** disjoint priced paths with old marks retained and one shared lie budget.
- **Mark:** the target totals of the original paths remain separate, even though previously allocated mass is pooled for affordability.
- **Move:** for each word of path labels greedily take the smaller of remaining path mass and current pooled mass plus surcharge. The step is monotone in all the old loads.
- **Read:** the fixed word works exactly when greedy finishes every target. Minima of affine functions give its exact threshold. At integer target totals, evaluate an optimal word at the rounded-up surcharge; all its new increments are then integers, so there is no extra rounding penalty.
- **Check:** prices 7 and 4 with two extra marks achieve real surcharge 4/5, integer surcharge 1. The unconstrained geometric bound 11/15 is unattainable.
- **Boundary:** no realization of these independent reads in actual primes is assumed.

[Proof and 1,059 checks](https://github.com/eliottcassidy2000/math/blob/d59de4aad187290529df57397337c63496876cf8/research/weighted_parity_unequal_path_mark_allocation_exact_20261213.md) · [Hadamard's independent greedy test](https://github.com/eliottcassidy2000/math/commit/99c1fddf5f5c25c1025f4ed5dae9a7b916ea16fe).
