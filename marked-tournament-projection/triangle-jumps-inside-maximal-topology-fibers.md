# Triangle jumps inside maximal topology fibers

The [largest paired profile fibers](./sharp-paired-topology-profile-fibers.md) fix n chord bits (the n−2 shortest chords and the two next-span end chords). All other bits are independent. Both endpoints become strongly connected by span three. Here is the exact amount of triangle dynamics they hide, using the [physical-line triangle jump identity](https://github.com/eliottcassidy2000/translations/blob/3d8dd6cc202f7e55a41615e9f4a3091c0e926cdf/tournament-topology/physical-lines-and-reachability.md).

Name the first endpoint by its leftmost span-two bit 0. For every maximal profile and n≥5 the triangle difference Δ from the named endpoint to its complement has the law
```
Δ = n−4 − Binomial(2n−10, 1/2) − 2·Bernoulli(1/2),
```
with independent summands, under a uniform choice of line in that one fiber. In particular every signed jump between −(n−4) and n−4 occurs within each maximal profile at n≥6. At n=5 just the two values ±1 occur. The centered variance is (n−3)/2.

Proof: if d_0,d_last are the named endpoint's outdegrees, Δ=d_0−d_last−1. One can see this by starting from full arc reversal, which preserves the triangle count, then adding one to the first-vertex outdegree and subtracting one from the last to restore the spine. This changes Σ_v binom(d_v,2) by 1−d_0+d_last. That sum counts transitive triples. If A and B are the numbers of backward chords incident to the first and last vertices, respectively, Δ=n−2−A−B. The forced span-two and span-three bits at each end are opposite, so they contribute exactly two altogether. The free chords incident to exactly one end contribute 2n−10 independent bits and the free outer chord contributes one bit counted twice. Interior free chords do not affect the jump.

In a maximal profile that admits blue, the same calculation over uniform blue lines gives Δ=n−4−2 Binomial(n−4,1/2): the two lists of singly incident free chords pair by reflection, and the outer chord remains independent and fixed by reflection as a position. In particular the blue jump has parity n modulo two. Thus even when both paired topology histories are held fixed, the triangle-axis extremes are still available; topology collapse does not cause these particular jumps.
