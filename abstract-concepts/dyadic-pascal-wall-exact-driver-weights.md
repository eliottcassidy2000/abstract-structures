# A dyadic cooling wall retains a Pascal root order

- **Carrier:** width-limited absolute-difference corridor with a periodic binary right wall. The wall is a phase shift of one Pascal polynomial (1+x)^a on a power-of-two period P. A driver at inward depth j solves D^j y=b.
- **Read:** put m=P−a. The minimum possible fraction of paid ticks is 2^(−popcount(m+j−1)). On a large enough dyadic period L the exact root order is L−m−j; the binary complement explains why the count concerns m+j−1 rather than j alone.
- **Glue:** dyadic halves either repeat, split a nonzero folded coordinate into one chosen half, or in the crossing case retain the submask coefficients that clear one threshold after converting the basis. This gives exact multiplicity, not just a period. With wall 1000 and width129, column125 has slope128 and 32 minimizing inner launches.
- **Phase:** for a single pulse per P and j=L−P, the exact latest time for **one tall column** with binary neighbors inside is (M−1)L−P+θ+1 updates, wall pulse at θ. A different phase affects the finite wait without changing the slope.
- **Reuse:** the [periodic cooling atlas](../concepts/guarded-computation/gilbreath-periodic-wall-sharp-cooling-rate.md), [wall phase and travel time](gilbreath-wall-phase-and-cooling-travel-time.md), and [first-arrival fold](diagonal-rank-and-curried-first-arrival.md) have distinct notions of timing. No actual prime column is shown to become binary.

[Proof and independent replay](https://github.com/eliottcassidy2000/math/blob/845f3df25ac0addf90c4b5b9edf8d652f9ea7a6d/research/gilbreath-dyadic-lucas-wall-closed-cooling-formulas.md).
