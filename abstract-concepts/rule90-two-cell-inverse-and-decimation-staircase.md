# Exact recovery of a periodic Rule 90 spatial state

Compare [one-cell word realization](one-cell-circulant-recurrence-and-rule90-readout.md), [arithmetic aliases](selfridge-rule90-arithmetic-aliases-and-sidecars.md), and [the five-site Petersen bridge](shifted-rule90-fermat-petersen-three-five-clock.md). A word realized at one cell is not the same as its original spatial state.

**Operation.** Group inverse spatial roots by the temporal eigenvalue remaining after the chosen time stride. Before decimating, the roots are paired; two adjacent cells separate each pair and one cannot. After decimation, the cluster size controls the spatial tap count. For even rings, count the extra jets caused by dyadic sampling, not just the distinct roots. Consecutive spatial taps give a Vandermonde basis including the jets. As completed clusters drop out, the heights of the time columns decrease, yielding an exact staircase with information-optimal total bit count.

**Controls.** Four reads recover the five-cell period-three space of fifteen nonzero states. On the smallest exact time-27 ring the promised space is 50 bits. At stride three, six cells are necessary and two columns of height nine plus four of height eight attain 50 bits. This is a genuine matrix indexing transfer, not an identity between a time trace, a Petersen edge, and a covering certificate.

[Exact proof and 837 rank checks](https://github.com/eliottcassidy2000/math/blob/033c2f27d7f1377bd5edf2ab517ed70c90e537c3/research/ramanujan_rule90_state_recovery_two_cells_and_decimation_staircase_20261213.md).
