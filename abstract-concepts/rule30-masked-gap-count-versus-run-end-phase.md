# Rule 30: counting a boundary trace is not tracking source positions

The [width-22 strip census](https://github.com/eliottcassidy2000/math/blob/e41042f6e2bc8629fa5fff1bd1f6f98c2115fa61/research/rule30-width22-exact-gap-share-and-critical-cycle.md) optimizes the count of three-zero gaps under an alternating center. The optimal cycle gives rates 3/14 per gap and 6/23 per elapsed tick; both are conditional upper bounds for the actual impulse, not a periodic-center exclusion. Accounting for the exact outer-column update before projection is essential.

A different observable is the [marked run-end shell](https://github.com/eliottcassidy2000/math/blob/f5e9e959ca3bdd78d265c856214291b393a1539f/research/rule30-actual-run-end-rule90-marked-shell-witness.md). Actual impulse rows 14 and 17 agree in run-end count, side totals, and number at even sites, but have a different center contribution at age 2P−2. The endpoint module reads the address class 2 modulo 4 instead of the total. The exact Rule 90 decomposition makes this an actual term in the nonlinear Rule 30 orbit, but contributions from other source rows can cancel it.

The first statement concerns periodicity as a hypothesis and optimizes an entire right trace. The second marks one source row and moves in its propagation age. Neither statistic can replace the other.
