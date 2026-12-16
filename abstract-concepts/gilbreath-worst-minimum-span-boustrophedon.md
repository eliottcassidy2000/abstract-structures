# The hardest profile alternates its integration direction

For each strict signed difference word, the shortest integer catalogue is found by integrating positive magnitudes from 1 at the smaller endpoint. To maximize that minimum diameter over all direction words, feed each next integration the preceding sorted row in descending order. This maximizes all prefix sums simultaneously and forces alternating integration directions (a period-four signed word). The resulting worst minimum has EGF exp(x)(sec(x)+tan(x)−1) and factorial growth, unlike the exponential least mixed span.

[Proof from the two-variable reflected recurrence](https://github.com/eliottcassidy2000/math/blob/d3fa549322ea4b5c3dd8aaffdc9ea78e1ea7cab3/research/gilbreath-worst-shortest-orientation-word-boustrophedon.md). This is for full profiles on exactly d+1 labels; it neither applies to the left-edge-only model nor controls the chosen consecutive primes.
