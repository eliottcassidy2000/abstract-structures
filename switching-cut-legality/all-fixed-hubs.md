# There is a new cut-legality obstruction at every fixed hub count

This extends the [four-hub result](https://github.com/eliottcassidy2000/abstract-structures/blob/main/switching-cut-legality/four-hubs.md) to every k≥3. Let n=2h+1 (odd) or 2h+2 (even), with h≥4k². An edit support passes all switches on fewer than k vertices but fails a k-vertex switch for the first time at
```
s_k = kh − binom(k,2) + 1             (odd n),
s_k = kh − ceil(k(k−2)/2) + 1         (even n).
```
At this first threshold all chosen edits cross the offending cut. Larger switches and complemented cuts cannot help for these sizes, so this witnesses an actual new legality test and not an earlier obstruction in disguise. It does not classify quartic distance minima.

For a marked k-set S, the singleton tests give d_v≤h. Put J(S)=sum_(v in S)(h−d_v)+2e_G(S). The count crossing S is kh−J(S). Switching S shortens the support just when J(S)<k(k−1)/2 for odd n, or J(S)<k(k−2)/2 for even n. The number of chosen edges is at least that crossing count, yielding the lower bound. At s_k the (k+1)-cut half-size is at least s_k under h≥4k² (and grows with side size up to n/2). The same holds for the smallest complement of a cut. No larger side or complemented switch can improve.

For sharpness take k independent hubs, connect each to a prescribed number h−δ of distinct nonhub vertices, and add no other edge. Use these balanced integer deficits:

| n | k | hub deficits |
|---|---|---|
| odd | 2r | r−1 copies of r, r+1 copies of r−1 |
| odd | 2r+1 | one r−1, all others r |
| even | 2r | one r−2, all others r−1 |
| even | 2r+1 | r copies of r, r+1 copies of r−1 |

Their sum is precisely the largest integer strictly below the threshold. Each proper subset of j hubs has sufficient deficit: for odd k/odd n its sum is at least jr−1, which is at least j(j−1)/2 for 1≤j≤2r; for even k/even n its sum is at least j(r−1)−1, at least j(j−2)/2 for 2≤j≤2r−1, and singleton deficits are nonnegative. In the other two cases the smallest deficit alone proves the proper-subset test: j≤2r−1 in odd order or j≤2r in even order. Any tested set of fewer than k vertices containing a nonhub has a deficit at least h−k, which alone pays its threshold. Thus all smaller cuts pass. Distinct neighbors for each hub exist, since n−k≥h, and no nonhub has degree above k.

One more marked hub really adds a new obstruction. The sharp thresholds use a balanced deficit among the marked hubs, not a new edge type; the only geometry needed to realize them is an ordinary bipartite support. Separating rule complexity from the shape of its target is the same distinction as in the marked alternating-table problem, without identifying the switching hierarchy with PH.


[Uniform construction for h≥2k](https://github.com/eliottcassidy2000/math/commit/ecd36983f49b9340ab6a468df14c3334f60c3c1e) states the precise degree-deficit balance without an unquantified sufficiently-large-order convention.
