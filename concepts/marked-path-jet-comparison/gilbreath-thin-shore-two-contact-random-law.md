# Two contacts remove the rare long-cycle mean

In the [uniform full two-matching model](https://github.com/eliottcassidy2000/abstract-structures/blob/b07e27ad2a4eb79f0579a69be6788e5fe9484e19/concepts/marked-path-jet-comparison/gilbreath-thin-shore-random-torsion-law.md), let H be the original torsion order. Independently choose two distinct uniformly random colors on one of the size-n shores and contact just those two. Write H' for the order after contact. Then for every d≥2 dividing n,

    Pr(d divides H') = Pr(d divides H) · 2(n−d)/((d+1)(n−1)).

This is a finite geometric sampling experiment, not just formal erasure: give the two chosen colors scale 2, all other colors scale 3, and use total width 10. Because the selected colors are on the same shore, no triple contains both. Four pockets have width 2 and every other pocket width 1. For each selected color two width-two pockets omit it, and no width reaches 3. Hence exactly the selected columns contact, by the [anisotropic rule](https://github.com/eliottcassidy2000/math/blob/2d5bc3b5da2e45a1ed6c9faec0952a5d2085d8ed/research/euler-gilbreath-anisotropic-pocket-torsion.md). The pockets are disjoint by linearity and the minimum marker scale 2.

## Marked-cycle calculation

Condition on d dividing H. The relative derangement has all cycle lengths multiples of d. Its scaled cycle sizes, dividing each length by d, have the cycle count law of a permutation of N=n/d with weight θ^(number of cycles), θ=1/d. Indeed the original fractional cycle-type count is product 1/((d k)^(c_k)c_k!), differing from that of a permutation of N by one factor 1/d per cycle; normalization removes the other constants.

The [contact gcd law](https://github.com/eliottcassidy2000/abstract-structures/blob/252ed669bf7fd399c3d728870a78e2f0b192ecad/concepts/marked-path-jet-comparison/gilbreath-thin-shore-contact-gcd.md) says marks in different cycles impose no new restriction. Within a cycle of original half-length ℓ, moving the second mark cyclically from the first can give ℓ−ℓ/d nonmultiples of d, so precisely ℓ(ℓ−ℓ/d) ordered pairs fail the divisibility test. The conditional failure probability, before averaging, is (1−1/d) sum ℓ²/[n(n−1)].

Under the weight θ on N, two distinct fixed labels are in the same cycle with probability 1/(1+θ). A direct way to see this is to insert labels in order: at size j either make a singleton of weight θ or choose one of j−1 slots in the old cycles of weight one. Erasing the last label reverses the construction and preserves the standard weighted law on the earlier labels. Existing cycles do not merge on insertion, and label exchangeability lets the chosen labels be the first two. Thus the expected sum of squared scaled cycle sizes is N+N(N−1)/(1+θ), including N=1 by direct inspection. Multiply by d², substitute θ=1/d and simplify the complement of the failure probability to obtain the formula. Divisor inversion gives the complete post-contact distribution.

## Consequences: vanishing excess and a parity signature

The original mean tends to 1+e by the [moment law](https://github.com/eliottcassidy2000/abstract-structures/blob/5b1a69cdd710cbf5daf701e2e0af4f1157fce2/concepts/marked-path-jet-comparison/gilbreath-thin-shore-torsion-moments.md). After two contacts the mean tends to 1. More precisely,

    E[H']−1 = 1[2|n]·(2e/3) sqrt(2/(πn)) + O(n^(−2/3) log^4 n).

To check the error, sum φ(d) Pr(d|H'). For d=2 the contact factor is 2(n−2)/(3(n−1)). For 3≤d<ceil(log² n) use φ(d)≤d and the previous product bound Pr(d|H)=O(n^(−1+1/d)), summing O(n^(−2/3) log^4 n). At larger d the original probability is O(1/n) uniformly by its exact product formula, while the contact factor is O(1/d). After multiplying by φ(d), their sum is O(τ(n)/n)=O(n^(−3/4)), using τ(n)=O(n^(1/4)). In particular the n-cycle, which supplies the entire limiting excess mean without contact, contributes exactly zero after contact. Two contacts on opposite shores instead preserve H identically, so merely counting damaged coordinates cannot recover either mean.
