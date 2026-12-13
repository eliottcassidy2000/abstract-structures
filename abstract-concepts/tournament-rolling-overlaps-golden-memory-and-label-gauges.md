# The four tiling fibers, rolling overlap recursion, and golden memory

**Status:** exact finite and all-size statements below. This adds a rolling overlap metagraph, distinct from the usual tile-complement line graph. It does not claim all aspects of metagraph structure classified or solve graceful trees.

## 1. What the four fibers count

A rooted tiling means a tournament with an ordered directed Hamilton path providing the labels. An ordinary unrooted node forgets this path, but does not identify a tournament with its converse. The tilings over T are its ordered directed Hamilton paths modulo Aut(T); that action is free. This is the [existing orbit-count theorem](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/tiling_count_theorem.md). At order four the transitive board contributes 1/1=1; the source and the sink extensions of a directed triangle contribute 3/3=1 each. The remaining board is rigid and contributes 5/1=5. On a labeled presentation consisting of 0→1→2→3→0 and 2→0,3→1, the paths are the four cycle cuts and 3120, using both diagonals. There are eight tilings in all because the three chords of a fixed path are free.

For the labeled path 0→1→2→3 let a,b,c be the forward bits of 02,03,13, and write mask a+2b+4c. The full partition is
```
T (transitive): 7
P (a source above a cyclic triangle): 3
Q (a sink below a cyclic triangle): 6
S (strong): 0,1,2,4,5
```
Tile-complement lines pair x with 7−x. Hence the S node has one blue loop, one blue edge to T, and one black edge to each of P and Q. Blue means the anti-diagonal path reflection fixes the tiling, namely a=c; the usual inside-out complement and backwards reflection are the two distinct involutions in the [four-vertex pants calculation](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pair_of_pants_four_vertex_tilings_20261127/README.md). If converse is folded as well, P and Q merge, leaving fibers 1,2,5 and two parallel black lines from their merged node to S. Do not confuse this with a one-edge path-exchange graph or a rolling overlap graph. See [the three-sorted archive](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/07-reflections/the-merged-metagraph-is-a-three-sorted-recursive-incidence-object-codex-S2.md) for complement incidence and endpoint deletion.

## 2. A rolling metagraph and its exact recursion

Let W_m have as vertices the rooted tilings of order m, and take one directed edge for each rooted tiling of order m+1, from the first m sites to the last m sites. Given two ordered windows of length m that agree on their shared m−1 sites, all pair arcs of the new m+1 window are specified except the edge between its endpoints. This yields exactly two parallel edges, not two different choices of overlap. Every vertex has in-degree and out-degree 2^(m−1). For m≥2,
```
W_(m+1) = 2 L(W_m)
```
where L is the directed line graph on the named edge instances and 2 doubles all its arrows. This follows because two successive named edges in W_m are the first and last windows of order m+1, and the far corner can be oriented either way. The initial W_2 is one vertex with two loops. With the outgoing arrows chosen uniformly, the walk reaches the uniform distribution from any initial tiling after precisely m−2 steps in the worst case for m≥3. After t≤m−2 steps, the final window retains exactly the initial orientations on an overlap of length m−t; its other non-path arcs are freshly sampled independently when their second endpoint arrives. At length two nothing remains unfixed, whereas an overlap of length three still has one free chord. It is the same reason that a common window must be kept in a composed span.

Even lumpability by unrooted type fails at every m≥4, including if converses are identified. At m=4, masks 0 and 4 are both S but only mask 4 can roll into T. For m≥5 prepend a transitive chain of length m−4 dominating the rigid board S. The same unrooted type admits paths ending at vertices of S of different in-degrees; dropping the first prefix vertex leaves the same unrooted suffix U. Conditioned on the final backbone edge ending at the newcomer, the expected cyclic-triangle increment is binom(m−2,2)/4+d_U^-(last)/2. For an arc among the other vertices a cycle uses two independent new bits; for a pair involving last, only the old in-neighbors can complete a cycle and do so half the time. The differing expected cyclicity forbids lumpability even with converse folding, because total cyclic-triangle count is invariant under converse.

## 3. At order four, the unrooted temporal process has infinite memory

Despite the rooted two-step mixing, even the stationary unrooted observation sequence is **not Markov of any finite order**. Its hidden bit is c, the remaining chord of the suffix triple. While staying in S, the unnormalized update on c=0,1 is
```
(1/4) [[2,1],[1,1]] = (1/4) [[1,1],[1,0]]².
```
Indeed the successor mask has first bit c and two independent fair bits. From c=0, the S-successors are 0,2,4; from c=1 they are 1,5. After T and then S the c proportions are (1,1); after P and then S they are (2,1). If P and Q are already merged, the latter proportions are instead (3,2) because each singleton has the same stationary mass and the two successor rows add. Both pairs of posteriors remain distinct after any further run of S, since the matrix is invertible. The chance next to see T is one quarter of the posterior mass on c=1, so two histories agreeing on any prescribed finite suffix S,…,S still predict different probabilities.

The positive matrix has eigenvalues φ² and φ⁻² before dividing by four; the dependence on the previous non-strong node decays at rate φ⁻⁴ per extra strong step, but does not vanish at finite depth. This is an actual Fibonacci transfer on the marked state, not an inference from the coincident numbers of tiles.

## 4. Square sums and graceful differences: keep two label gauges

The [square-sum port register](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/square_sum_ports_20261023/README.md) keeps the actual endpoints after cutting a path; the [graceful exchange register](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/graceful_fiber_obstructions_20261019.md) keeps component contacts and the numerical difference slot. Its companion [exchange note](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/graceful_square_exchange_20261019.md) separates endpoint rotations from unconstrained graph flips. These are different operations from rolling a fixed-order tournament window, but all require keeping the mark that the next step uses.

A direct common-label interpretation is impossible: if a tree is gracefully labeled by consecutive labels 0,…,m and every selected edge sum is a square, then {0,m} must occur and m must be square. The edge of length m−1 must be {0,m−1} or {1,m}, so it has sum m−1 or m+1, neither square when m≥2. In the positive label convention 1,…,n the same proof uses the largest-edge sum n+1 and the neighboring sums n and n+2. Thus a joint construction must use distinct gauges, such as actual square-sum integers for one test and compressed ranks for the other. The explicit separate-gauge selectors in the [square-sum concept card](https://github.com/eliottcassidy2000/abstract-structures/commit/2601fe27d862d236b40813fb52052ec03c67fc84) do not contradict this obstruction.

A separable extension for future work is to attach endpoint labels and their permitted arithmetic tests to rolling windows while keeping the width and the ordering explicit. Deleting the mark and then joining two marginal distributions is not valid, even before arithmetic constraints, as the exact order-four Markov obstruction shows.
