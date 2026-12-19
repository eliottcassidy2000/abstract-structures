# One below the maximal safe append can destroy most of the upper interval

The [maximal-append theorem](https://github.com/eliottcassidy2000/math/blob/cebf8e468e2f845d2bf043c214ef633ace16c62c/research/gilbreath-prime-two-maximal-safe-append-and-interval-propagation.md) preserves the complete right-edge interval when the half-gap is exactly M=1+Σb_i. This has no tolerance even at M−1, for right edges genuinely reached by cold positive-integer half-gap inputs. The example below is **not** a consecutive-prime input.

## The exact one-below criterion

For a right edge b_0,…,b_(n−1), put S_j=Σ_(k≥j)b_k and S_n=0. Appending M−1=S_0 uses only subtractions, including equality, so the next edge is (S_0,…,S_n), with apex zero. Applying the [backward shield test](https://github.com/eliottcassidy2000/math/blob/d5519c289d5fcb6976f58e8c3e368b0574e7ff94/research/erdos-gilbreath-anchored-right-edge-complete-interval-and-shortest-hole.md) to this edge gives an exact condition for preserving the complete interval:
```
b_j ≤ 1 + Σ_(k>j)(k−j−1)b_k,  for every j.
```
Indeed S_j≤1+Σ_(i>j)S_i, and subtracting S_(j+1) leaves each b_k with multiplicity k−j−1. The immediate neighbor b_(j+1) makes no contribution to this test, unlike in the original complete-edge criterion.

## A reachable family and its entire safe-set count

Feed the positive half-gaps 1,2,4,…,2^(n−1). The right edge after n steps is (2^(n−1),…,2,1), since each append to that point was maximal. Every apex is one and every edge has the complete interval. Its next maximum M is 2^n. Instead append 2^n−1. The new apex is zero, so it is still cold, but the updated edge is
```
(2^n−1, 2^(n−1)−1, …, 3, 1, 0).
```
For n≥3 its largest permissible gap is M'=2^(n+1)−n−1. Reading upward, the first failed comparison is 3>2, so the last hole is M'−5=2^(n+1)−n−6. In fact exactly five consecutive gaps at the upper end remain safe.

There is also a closed count for the whole safe set, not just that upper component. Start from the target interval [0,1]. Inverting the centers 0,1,3 gives in turn [0,1], [0,2], [1,5]. Thereafter, before inverting center 2^k−1 for k≥3, the maximum of the preceding set is 2^k−k, strictly below the center, and its minimum is positive. Hence the reflected and translated copies in the inverse are both nonnegative and disjoint. Each center doubles the count. The new edge has exactly 5·2^(n−2) safe nonnegative gaps; their fraction of [0,M'] tends to 5/8. For n=3 the new edge (7,3,1,0) has safe set [2,6] ∪ [8,12], and 7 is the last hole. Thus the maximal transition is genuinely special: one less can leave a cold apex while losing a nonvanishing fraction of the next certificate.

Three archive comparisons: [Lonely Runner's two-deletion repair graph](https://github.com/eliottcassidy2000/math/blob/f56d1d002a68835281f3993f3eb04115344b51db/01-canon/theorems/THM-4166-two-deletion-repair-graph-haar-odd-tail-transfer.md) separates a valid local witness from what remains in its repair class; [Rule 30 fixed-width synchronization](https://github.com/eliottcassidy2000/math/blob/f56d1d002a68835281f3993f3eb04115344b51db/05-knowledge/results/riemann_rule30_damage_front_all_widths_synchronizing_20261211.md) illustrates why a particular word is not a robustness theorem; and [the Delsarte–Lonely Runner comparison](https://github.com/eliottcassidy2000/math/blob/f56d1d002a68835281f3993f3eb04115344b51db/07-reflections/lrc14-l7-tail45-delsarte-bridge-codex-s72.md) distinguishes a raw scalar diagnostic from a certificate. Here the last apex, the uppermost safe interval and the full safe set are three different readings.
