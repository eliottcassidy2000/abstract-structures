# Integer capacity at component boundaries

A useful question before rounding an average: how much of the supply must be spent once per component, and can two components charge the same unit?

## A geometric upper bound

In the [shifted-grid realization theorem](https://github.com/eliottcassidy2000/each-problem/blob/6bea6cd24616d5cc21b7887164ff6bc4a55cce66/lonely-runner/lagrange-exact-grid-occupancy-histograms.md), cut the integer circle at all gaps of length at least the bin width D. Outside the all-full case there are c ≥ 1 cuts. A resulting cluster of span L uses at most L+1 distinct integer sites, but contributes D+L to the sum T of occupancies over D shifts. The difference is at least D−1 per cluster. If the minimum and maximum occupancies are b,m, each cluster changes the count by at most one, so c ≥ m−b. This proves

    k ≤ T − (D−1) max(1,m−b).

In the unordered problem this bound is sharp subject to m ≤ 2b and k ≥ m. Keeping the phase order would retain extra information: each cluster has at most one upward jump around the shift circle, so c is also at least half the cyclic total variation of the ordered word.

## A combinatorial lower bound

In the [strict Hamilton allocation theorem](https://github.com/eliottcassidy2000/each-problem/blob/c0f4f337a159bc946b280f0586f1feb761af66c4/research/lagrange-strict-integer-hamilton-core-singleton-budget.md), partition a tournament into q ≥ 2 blocks. Internal odd-cycle packs are already spent on their respective blocks. The remaining weight must cover a baseline and a unit of slack per block, less the single global baseline. Each nonempty pack has even weight, so

    W_cross ≥ 2q−1  ⇔  W_cross ≥ 2q.

One pack that touches several blocks still counts only once. A nested strong chain certifies distinct crossing triangles by their first new vertices. A singleton strong component is an obstruction even when the total budget looks ample.

## What this comparison preserves

Both arguments subtract all locally committed supply before comparing the remainder with the number of interfaces. The signs differ: a gap **removes** capacity, while a crossing pack **provides** capacity. There is no inverse correspondence between shifts and tournaments. The first theorem realizes a histogram, not a marked word; the second allocates a given Hamilton count, not an arbitrary requested count.

Next test: fix a cyclic occupancy word rather than its multiset. When can the variation bound on the number of clusters actually be attained at the prescribed site count?
