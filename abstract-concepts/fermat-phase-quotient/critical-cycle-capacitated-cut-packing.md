# Critical-cycle capacitated cut packing

**Read this when:** a finite observation bank almost exhausts its worst-case error budget, and you want to remove redundant observations without destroying it.

Build a graph of label pairs whose full-bank distance is minimum. Each candidate deletion consumes one unit at each edge its binary column separates. A gap to the next distance lets the other edges be ignored only if the total candidate deletions cannot eat that gap. At the last feasible error budget the selected cut masks must be disjoint. One error below, the same incidence data works, but capacity goes from one to three on each edge. This is a capacity change, not a new state-space encoding.

At Fermat port 274177 the checked critical graph is two 32-cycles. One below the physical ceiling, the minimum number of added slots is bracketed by 274154 and 274155. An explicit ten-slot omission proves the upper bound. The gap is precisely whether ten nonempty physical cuts fit at edge capacity three; the zero slot is free. The pair graph is cross-quotient, and all omitted cuts are from the fixed physical bank.

[Proof, scope and replay on math/main](https://github.com/eliottcassidy2000/math/blob/5c4959de63da2c544e25e5457609c1dd57aca2e8/research/fermat_phase_one_below_physical_error_ceiling_20261214.md). Distinct from the mixed-prime ceiling, analytic primality, and arbitrary-question balanced cuts.

With one permanent erasure at the same wrong-reply budget, edge capacity is two. Neményi's named XOR obstruction and a six-nonzero-cut witness give exactly 274158 additions. [Exact result and replay](https://github.com/eliottcassidy2000/math/blob/f57e06d16f25e1a8ff4fe1489a9c1abf592921cf/research/fermat_phase_one_erasure_exact_six_nonzero_20261214.md).

The capacity-two exchange cycle contains all optimal banks of exclusively weight 18. An anchored exact search rules out exactly three, four or five such cuts; any other optimal component needs four or more heavier cuts. [Replay](https://github.com/eliottcassidy2000/math/blob/794480351b7ff5cf932af5ae4090ad5adf2ceee0/research/fermat_phase_capacity_two_heavy_separation_gap_20261214.md).

**Full census now available:** Fermat's [ten-anchor search](https://github.com/eliottcassidy2000/math/blob/14ae7505dd18f281738f9b15e453d5418a9865e5/research/fermat_phase_capacity_two_all_optimal_64_banks_20261214.md) rules out every heavier component. All 64 optimal banks are the sliding windows on the one exchange cycle.
