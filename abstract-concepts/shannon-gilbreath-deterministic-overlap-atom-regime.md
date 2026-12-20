# Exact deterministic overlap balance in the heavy-atom regime

Let the target be uniform on M edges of an Eulerian strongly connected overlap graph. Start at a marked vertex carrying a loop (e.g. the all-zero entrance). For any geometric ratio 0≤q<1 with q^(M−1)≤1/M, the minimum TV over **single walks** is exactly
```
Σ_(j≥0) ((1−q)q^j − 1/M)_+.
```
This gives a deterministic branch for arbitrarily large overlap graphs, complementary to the [near-flat realization](https://github.com/eliottcassidy2000/abstract-structures/blob/a889ae24e7a02cbc29e873cb246c428e2dec2fad/abstract-concepts/gilbreath-discounted-interior-single-tape-attainment.md) and the [mixture curve at entrance 00](https://github.com/eliottcassidy2000/abstract-structures/blob/58046c75b1205a5f9cd3351e1a3f49d8449cf6e6/abstract-concepts/shannon-gilbreath-two-shared-bits-exact-discounted-curve.md).

Each time index is an indivisible weight atom a_j=(1−q)q^j on one physical edge. For atoms assigned to the same edge, (Σ a_j−1/M)_+≥Σ(a_j−1/M)_+. Summing gives the lower bound without using the graph at all. To attain it, choose an Euler circuit at the marked entrance with its loop last (cyclically rotate the tour after that loop). Follow the first M−1 edges exactly once, then stay on the marked loop. Each of the first atoms has a distinct edge and the entire remaining mass on the loop is q^(M−1)≤1/M. This walk incurs no loss besides unavoidable atom excess. The proof uses the arbitrary-tape realization of overlap walks; no prime attainment follows.

At two shared bits and stride one, M=8. The regime extends through q=8^(−1/7), about .743. At q=1/2 the deterministic optimum is 1/2, versus the mixture optimum 5/16: the first two atoms alone overshoot. At q=2/3 the deterministic optimum is 71/216 (the first three atoms exceed 1/8). See also [Euler's independent middle band for both entrances](https://github.com/eliottcassidy2000/math/blob/808082598343e0d775703bd5d7a010552f6648a5/research/euler-gilbreath-two-bit-deterministic-middle-band.md). The explicit edge order 001,011,111,110,101,010,100,000 gives the witness from 00.

For the [tilted first variation](https://github.com/eliottcassidy2000/abstract-structures/blob/03c8df998f7df56a963ac7a4fe025954992b7e4d/abstract-concepts/gilbreath-oriented-distance-overlap-first-variation.md), there is a separate immediate exclusion: finite-q nonnegativity capacities cannot force a new active edge sufficiently near 1. Every optimal edge law is O(1−q) close to strictly positive U (the first-variation proof gives a feasible correction of this size), so all edges remain positive. Ties between signed-flow directions can still be broken by the perturbation; this does not classify the exact signed active set at entrance 0001.

Archive links in spirit: indivisible Mondrian pieces, the finite matching cap, and a rooted Euler-tour lift distinguish indivisible visits from fluid mixtures. The Euler order here is an exact construction.
