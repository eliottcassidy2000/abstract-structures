# The inverse fold core is read by alternating prefix sums, not by the band width times depth

The [narrow-band inverse theorem](https://github.com/eliottcassidy2000/math/blob/1df16d4b3bd8d79cf74fb958e006b4640a2c4a6c/research/gilbreath_narrow_band_inverse_folds_sharp_quadratic_20261214.md) gives d+1 preimages for d centers in [A,A+B] and dB<v<A−dB. Use the [facing boundary on a turning path](gilbreath-turning-inverse-branch-test.md) to sharpen the condition without any statistical model. All centers here are positive integers and are indexed in **inverse** order.

For centers a_1,...,a_d, let M_j=max(a_(j+1),...,a_d,0), and put

    q_0=0, q_j=a_j−q_(j−1), U_j(v)=(−1)^j v+q_j.

The set of positive targets v satisfying

    U_(j−1)(v)>0,    U_j(v)>0,    U_(j−1)(v)+a_j>M_j
    for all 1≤j≤d

is an explicitly computable open interval (possibly empty). For **every integer target in this interval there are exactly d+1 positive preimages**. Both endpoints follow by intersecting one-sided inequalities of slope +1 or −1. One pass forward for q and one pass backward for M suffices.

Proof: the all-reflection branch remains at U_j. At step j its other predecessor is U_(j−1)+a_j, which exceeds every remaining center and thus has only the addition branch forever after. Each of these d exits therefore gives one positive preimage at the end. Different histories cannot meet, since a candidate at any stage maps deterministically back to the previous stage and the two choices are distinct when the driver is positive. The continuing reflected branch adds one more. Strict inequality avoids final zero and cases where an older exit could give a second reflection at equality. This is a sufficient criterion, not a classification of every target with exactly d+1 preimages.

Example: repeat the inverse-order packet (A,A+1,A+1,A), with A≥4. Then q after each packet resets to zero, and along a packet U takes values v, A−v, v+1, A−v, v. Every integer 2≤v≤A−1 satisfies the test, for arbitrarily many packets. Thus changing centers indefinitely can cost one new choice per fold without narrowing the target core as d grows. In contrast the alternating packet (A,A+1) drifts by +1 on every return and can eventually hit a boundary for the same v. Keeping the signed return, not just the inventory of center heights, distinguishes the two.

This gives an exact inverse count on a route's eligible facing boundary and can be used as a branch-pruning test in [the whole-bill sieve](https://github.com/eliottcassidy2000/math/blob/427a638ebe8bbbf5a2bc061f9740729ecc5656af/research/gilbreath_typical_origins_near_prime_gap_scale_toll_20261214.md). No bound is asserted on how often cheap prime paths have their sibling target in this interval.
