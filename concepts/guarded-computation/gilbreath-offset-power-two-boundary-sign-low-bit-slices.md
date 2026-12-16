# Exact low-bit slice ranks at power-of-two boundary offsets

Use the [simultaneous mod-eight invisible-toggle model](https://github.com/eliottcassidy2000/math/blob/e251e8d547bd67fb7680d6752b75ed6d7c4bef98/research/gilbreath-simultaneous-invisible-toggles-mod-eight.md), with P=2^d sources and one negative reference gate at (P−1−K,0), where K=2^q. The penultimate K=1 case is the [two-parity split](https://github.com/eliottcassidy2000/math/blob/05ed81bcc87f404ded7d34512ffd8589ccda273d/research/gilbreath-penultimate-sign-sharp-four-source-repair.md). There is an exact rank and repair budget at every power-of-two offset.

* For 0≤q≤d−3, the quotient is exactly the even-mask space separately on each **Hamming weight of the low q+1 index bits**, after removing source endpoints. It has rank **P−q−4**. Starting with all surviving two-source gates, the minimum number of extra gates is **(q+2)(d−q−1)−2**, and all can be chosen four-source at a single height, 3K.
* For q=d−2, no new masks activate. The exact rank is P−2d, as in the [top-bit blind spot](https://github.com/eliottcassidy2000/math/blob/4d1e3ca8e8c082604d03936d3f862c49e98e83cd/research/gilbreath-boundary-sign-two-pool-and-top-bit-seams.md).
* For q=d−1, the invisible responses are unchanged from the positive reference, of rank P−d−1.

## Surviving two-source menu and the invariant

Write n=P−1−u for a gate (u,i); the unsigned count is binomial(n,i). At the given boundary sign the activation of an invisible gate changes only if u<P−1−K and i is a submask of n−K. In subtraction by K, newly allowed bits can appear only if bit q of n is zero. In the one-carry case, this submask condition holds exactly for the carry starting at bit q and stopping at bit q+1: subtraction makes bit q available and clears bit q+1. Thus the sign deletes precisely the positive one-carry moves across that boundary. One-carry masks away from that boundary remain disjoint adjacent swaps preserving the low weight. In particular the complete two-source menu connects each pair (low weight, high weight), by swaps inside the two bit blocks. Those are all the two-source edges: their height has one set bit, and every invisible gate at such a height has just one carry when its activation changes.

Any newly activated invisible gate had at least two carries. When u<2K, the new allowed bit of n−K is only q (if subtraction borrowed), so an invisible affected gate always has just one carry, not two. Hence a genuinely new gate has some bit of u at position q+1 or higher. Every low (q+1)-bit source residue appears with even multiplicity in its parity mask, by pairing submasks of u differing in that high bit. It follows that every resulting mask preserves each low-weight parity separately.

For q=d−2, an altered gate with two carries would require both bit q and the highest bit in u, making u≥3K, beyond the negative gate of height 3K−1. Only the boundary swaps are lost; the components are now exactly the two top-bit shores each split by low weight, with one source endpoint removed on either shore. For q=d−1 there is no affected gate with bit q of u set below the sign, so nothing is changed.

## Four-source edges realize every permitted splice

Let h=d−q−1 be the high bit width, at least two. Set u=3K. Define c∈[0,K−1] and t∈[0,2^(h−2)−1]. Both i=K+c+8Kt and i=3K+c+8Kt share bit q with u, have exactly two carries (the first stop is q+2), and are submasks of n−K. They are newly activated.

In the first case the four indices have high parts, in units of 2K, of the form 4t,4t+1,4t+1,4t+2. After pairing the two with bit q zero, that pair is already joined by the two-source menu. The remaining two have low weight wt(c)+1 and high weights wt(t),wt(t)+1. In the second case the high parts are 4t+1,4t+2,4t+2,4t+3. The two with bit q one have the same high weight and are already joined. The remaining two have low weight wt(c) and high weights wt(t)+1,wt(t)+2. The masks stay within source indices 1,…,P−2.

For each low weight ℓ, these two families join every successive feasible high weight. The first can start at high weight zero when ℓ≥1; the second reaches high weight h when ℓ≤q. The missing extreme components are just source 0 at ℓ=0 and source P−1 at ℓ=q+1. Thus the components fall from (q+2)(h+1)−2 to q+2. Each further gate adds at most one rank, and the joins just listed use exactly (q+2)h−2 further gates. The simultaneous-toggle theorem makes this a count of physically distinct gate toggles in the frozen model, not merely a formal sum with incompatible references.

At P=128, q=0,1,2,3,4 give ranks 124,123,122,121,120, with minimum four-source menus 10,13,14,13,10 respectively. At q=5 the rank drops to 114; at q=6 it is the positive rank 120. The exact enumeration also agrees with the [placement census](https://github.com/eliottcassidy2000/math/blob/b147535abec22462daf8a9d9764228c21a3bdedc/research/littlewood-gilbreath-single-negative-rank-placement-census.md) through width 128. The stronger all-placement sufficiency claim is not made here.

## Three archive checks

- [Lucas-graded tournament metagraph layers](https://github.com/eliottcassidy2000/math/blob/d6ca8d5287b8a7767708b4d6c67a45750ffbb059/07-reflections/one-law-across-all-layers-graded-by-lucas.md) use the same submask test to identify live parity layers. A parity skeleton here likewise does not identify an integer gap tape.
- [Mixed Catalan thickening](https://github.com/eliottcassidy2000/math/blob/05f13b70654d83d360480a0c43d0b53583749b53/01-canon/theorems/THM-3557-low-width-mixed-catalan-thickening-no-go.md) distinguishes the first coefficient cell that survives from a full solution. The first new visible support here is a four-source splice, which repairs a rank deficit but need not fix all parities.
- [E6/E7 projections and the Moser gluing](https://github.com/eliottcassidy2000/math/blob/a995fd211bf9893c7598a3c497c8f739b220034f/05-knowledge/results/e6_e7_hadwiger_moser_sheets_20261130/README.md) retain support while transverse multiplicities change. Here the low slice labels are retained and the high-weight components reconnect, without erasing the parity between low slices.

Frozen comparison signs only; no claim about actual prime occurrence or the left anchored Gilbreath conjecture.
