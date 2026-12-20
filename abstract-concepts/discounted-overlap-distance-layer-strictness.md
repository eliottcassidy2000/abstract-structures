# Undirected distance-layer lower bound is strict at finite discount

For L≥3 stride-aligned shared blocks and the all-zero entrance, the [undirected layer lower bound](https://github.com/eliottcassidy2000/math/blob/905c4bb172f869c517ef097d5e4ab5c4e79523ee/research/nemenyi-gilbreath-discounted-overlap-all-distance-layers.md) is strict even in the convex hull for every 0<q<1. It remains sharp at first order as q→1.

The potential (q^D−q)/(1−q) has discounted edge differences in [−q,1]. Exactly the descending directed edges attain −q, and only entrance departures to layer one attain 1. Equality forces removals and additions to lie in these respective classes. But the state 01…1 in block symbols is at distance L−1 by the [zero-run formula](https://github.com/eliottcassidy2000/math/blob/5d870d57abdbf00efd6093719c61cee00e7a0881/research/riemann-gilbreath-zero-entrance-shift-distance.md). Its successors have distance L−1 or L, so it has no descending outgoing edge and cannot receive an entrance departure. Its required negative imbalance is −(1−q)/N, with N the state count. Hence the mass removed on its outgoing edges or added on its incoming edges is at least (1−q)/N. These changes miss their dual extremes by at least q^(L−1) and (1+q)(1−q^(L−2)), respectively. The excess TV above the layer bound is at least

    (1−q) min(q^(L−1), (1+q)(1−q^(L−2))) / (N(1+q)).

This is a second-order lower bound as q→1 at fixed L, and makes no claim of prime attainment.
