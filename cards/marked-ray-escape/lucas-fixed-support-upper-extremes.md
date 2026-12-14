# Fixed support: the two highest degrees determine the top sheet price

The [split-budget spectrum](lucas-quintic-split-budget-spectrum.md) maximizes over supports with a fixed edge count. At a fixed retained-edge support H, let d₁≥d₂ be its two largest ordinary degrees. Its exact maximum signed-degree range is **d₁+d₂**. This does not require the two high-degree vertices to be adjacent. If H is nonempty, every maximizing orientation and every witnessing extreme pair consist of a source A and sink B with d(A)+d(B)=d₁+d₂, where source/sink refer to retained edges only. In fact b_A≤d(A), b_B≥−d(B). Simultaneously orient all edges at A outward and all at B inward. The conditions agree on AB if it exists. Conversely equality in the two degree bounds forces those directions.

For a pinned orientation the same result becomes a simple pair enumeration, independent of any integral flow: let p_v be the signed degree already fixed by pins, and f_v its unpinned degree. The largest range is
```
 max_{A ≠ B} (p_A−p_B+f_A+f_B).
```
Indeed choose the pair first and orient the remaining edges outward at A and inward at B. Opposite endpoint constraints again agree on the common edge. This is an exact extremum, not an interval assertion for the spectrum under pins.

If the top-degree pair is unique as an unordered pair and both degrees are nonzero, the conditional probability that uniformly oriented H hits its maximum is exactly
```
 2^(1−d₁−d₂+1[AB is an edge]).
```
The two opposite source/sink orders are disjoint, and each fixes precisely d₁+d₂−1[AB is an edge] different arrows. Thus the graph adjacency of the two highest-degree marks does not change their achievable maximum but doubles its probability. If several pairs tie, use the union of these events, not a sum: two distinct required sources sharing an edge make their intersection impossible, and likewise for sinks. Otherwise their joint probability is the reciprocal power of two determined by the number of distinct edges incident to their required endpoints. This supplies an exact inclusion–exclusion formula that retains the arrangement of marks.

For example on the five seeds take H to be the disjoint union of a three-leaf star and one isolated label. The full range set is {2,4}, not the interval [2,4], even though the smallest range equals two by the [odd-degree support theorem](https://github.com/eliottcassidy2000/math/blob/c5791c8b4232da8171f1da41a2256aadde918f12/research/gilbreath_split_pair_eulerian_budget_and_parity_cutoff_20261214.md). If the center is neither source nor sink its signed degree is ±1 and both leaf signs occur, giving range 2. Otherwise its imbalance is ±3 and every leaf has the opposite imbalance ±1. Consequently price 344 is missing on this support, even though it occurs elsewhere at the same split count.

This is a symbolic two-sheet tournament result, not an assertion about the true Gilbreath prime wall. The four-point comparison is between the two extreme marked vertices and their chosen endpoints; a scalar score alone cannot encode the probability of the top price.
