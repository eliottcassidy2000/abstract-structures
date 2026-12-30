# Adaptive arc Farey wall compiler

[Proof and explicit missed optimum](https://github.com/eliottcassidy2000/each-problem/commit/55ffec881461b246418452e1b1e7ad0d7e06c84c), [historical S511c](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58965-L58975).

Carrier: n integer speeds with range V, triangular circular distances, threshold 1/n, static arithmetic gates, and adaptive comparisons of two-neighbor sums.

Exact cell bank: Farey denominator ≤max(n,4)V plus marked equality walls. Pair thresholds, distance comparisons, and sum comparisons are distinct crossing families. All twelve archived arc criteria are constant on each open refined cell.

Stationary optimizer: pair-sum denominators a_i+a_j suffice for M=max_t min_i ||a_i t||. Original midpoint bank misses the optimum for {1,2,4}: 7/24 versus 1/3.

Analogy: named simplex contact walls, Collatz modular carriage, and divisor-register phase transitions all need the active comparison constraints, not only nominal branch labels. No unrestricted Lonely Runner existence claim.
