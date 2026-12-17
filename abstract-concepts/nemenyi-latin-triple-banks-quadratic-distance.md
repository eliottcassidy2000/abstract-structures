# Latin translation banks reach quadratic distance with the optimal triple budget

Extend the [second-band pair-bank result](https://github.com/eliottcassidy2000/math/blob/bbd1f740f3e7ae1df01318afaa00055343e28a32/research/nemenyi-pair-obstruction-free-entire-second-band.md). Let n=3m where m≥9 is odd. Keep all pair loops on n binary marks. For every target d=n−1+r with 4≤r≤m², the minimum number of distinct added triples is **mr**. Thus this subsequence of orders reaches distance n−1+n²/9, not just linear distance.

## Construction

Use three shores indexed by Z/m. For each (a,c) in the same square, take a complete matching of triples
```
(i on A, i+a on B, i+2a+c on C),  i∈Z/m.
```
Choose r such matchings by taking whole rows with fixed c, then part of one row. All triples are distinct. Each mark has degree r. Within one c-row, every specified cross-shore pair appears at most once: the three difference coordinates are a, 2a+c, a+c, all bijective in a since m is odd. The maximum pair codegree C is therefore at most ceil(r/m). The total mr meets the necessary bound from singleton masks: each degree must be at least r, and each triple supplies three degrees.

## Check both marked lifts

For k selected marks, write w for the number of added triple reports that read odd. Counting incidence and subtracting twice the number of contained pairs gives
```
kr − k(k−1) C ≤ w ≤ kr.
```
Indeed for a triple meeting the support in j points, its parity lies between j−2 binom(j,2) and j. The complementary support reads mr−w, since the triple size is odd. Both lifts have k(n−k) nonzero pair reports.

If r<m, every size k between 2 and n−2 already has k(n−k)≥d, and the two singleton lifts have at least r extra reports by regularity. If r≥m, put K=(m−1)/2 and use C≤2r/m. For 1≤k≤K, kC≤r, so w≥r; also mr−w≥(m−k)r≥r. Both lifts then meet d because k(n−k)≥n−1. All remaining nonconstant supports have at least (K+1)(n−K−1)=(m+1)(5m−1)/4 pair reports. This is at least n−1+m² for m≥9, so they need no triple margin. The all-one support reads mr, at least n−1+r when r≥4. For r=1,2,3 the global complement instead forces at least d triples, so the stated equality mr applies only for **4≤r≤m²**. The earlier first-band theorem handles those small values.

The construction converts three synchronized modular difference tables into a physical triple bank. In the binary tournament chart each shore is a block of vertices, pair loops read the switched cut, and triples recover marked lifts. Unlike a generic balanced choice, the three simultaneous Latin difference maps explicitly cap pair collisions; no uniqueness or geometric universality of the pressure chart is assumed.
