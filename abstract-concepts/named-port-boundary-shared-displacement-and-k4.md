# One shared displacement distinguishes small port boundaries

The [named 140-progression inventory](https://github.com/eliottcassidy2000/math/blob/998dbd091cf1c549f541c0900976cb99ddee93e5/research/riemann-named-31-reserve-140-port-inventories.md) checks pairwise signed closure of port sets. There is a different three-way condition for small common vertex boundary B.

For each clock i form D_i, the subset of Z/31 obtained by summing all singleton steps with independent signs, using that inventory's named layer lengths. If B is empty, then 0 must lie in every D_i, by orienting Euler circuits. If B={u,v}, then v−u is a **nonzero** member of every D_i: orient an open Euler trail from u to v and orient any other circuits arbitrarily. Thus the common intersection makes an exact necessary test for each boundary size separately. It cannot be replaced by the three pairwise tests.

At 140, one of the following occurs for every signature inventory left by the pairwise filters:

| Port sizes | B empty not ruled out | Size two not ruled out | Forced size ≥4 |
|---|---:|---:|---:|
| (0,10,5) | 56 | 0 | 0 |
| (3,4,8) | 0 | 1,005 | 70 |
| (3,7,5) | 0 | 1,230 | 120 |
| (4,5,6) | 0 | 1,010 | 90 |

There are 840 inventories forced to have at least four odd ports when all three cyclic rotations are counted. These are this test's allowed boundary sizes, not realizability assertions. At 143, the sole remaining profile had 185 inventories permitting two odd ports by this criterion, and 40 requiring at least four. None permitted an empty boundary. The independent [physical exclusion at 143](https://github.com/eliottcassidy2000/math/blob/737f515c3659a9e96b14755b5df44952ffdcdf5c/research/heraclitus-named-steiner-143-excluded-by-eight-middle-clock-orbits.md) is stronger.

## With four odd ports and empty signed intersection, all three pairings must differ

Decompose each port graph into Euler circuits and trails pairing its four odd vertices. If at most two different perfect matchings of B occur, their union is bipartite. Give its two color classes signs − and +, and orient every trail from its negative endpoint to its positive endpoint. Then the total signed step sum is the same in all three clocks, namely Σ_(v∈B+)v−Σ_(u∈B−)u. If ∩D_i is empty this is impossible.

So **every** choice of trail decompositions must use all three perfect matchings of B. Each graph therefore forces a single pairing: if one of them allowed two, one would agree with one of the other two pairings, a contradiction. A graph with a connected component containing all four odd vertices cannot force one pairing. Indeed attach a new hub to all four odd vertices, split an Euler circuit at its hub visits into two trails on the original graph, and note that the two trails meet at an original vertex (they cover the original connected component). Swapping their tails at an intersection gives a second endpoint pairing. Thus the four odd ports split into two components in every clock, in the three different ways. Their abstract matching union is K4 even though the underlying paths live in three different clocks.

This is a geometry constraint for the empty-intersection branches, not an assertion that every K4 pairing can be placed or have a binary fill. It distinguishes simultaneous orientability from the [small profile and pair-boundary test](https://github.com/eliottcassidy2000/math/blob/279c990591864e45d01ecf348f00130e8f86ee56/research/riemann-named-reserve-143-pair-displacement-filter.md). To replay the table, in the linked 140 inventory verifier take the surviving list z[2]; intersect its three signed sum masks via v.reduce((mask,row,i)=>mask & sums(i,row),0x7fffffff), then tally bit 0, the remaining bits, or neither.
