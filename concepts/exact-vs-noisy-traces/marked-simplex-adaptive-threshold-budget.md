# Feedback saves one comparison in the marked simplex threshold test

In [the marked simplex model](https://github.com/eliottcassidy2000/abstract-structures/blob/e20698b049d252225bc528c86d2cb042aee8d3e1/abstract-concepts/marked-simplex-threshold-distance-sharp-budget.md), accept x*=(1,…,1) and reject a bad set containing all corners q e_i and contained in the union of x_i=q. Allow t≥1 adversarial wrong bits and no erasures. For **q≥2t+1**, the exact adaptive threshold budget is **2t+2**, versus the fixed threshold budget **2t+3 at q=2t+1** and **2t+2 at q≥2t+2**. In particular the three-coordinate Gilbreath lift test with one wrong bit needs four adaptive thresholds rather than five fixed ones.

**Lower bound.** The barycenter shares its first bit with some corner under every possible first halfspace. For the remaining 2t queries, answer truthfully when the two hypothetical inputs agree and alternate between their two answers when they disagree. At any point both hypotheses are consistent with at most t wrong answers each. Adaptive query choice does not help because the two hypotheses see the same transcript. Thus 2t+1 queries cannot suffice.

**Upper bound.** For label i, use the original halfspace
```
m * sum_(j != i) x_j + x_i ≤ m(q−1)+1,       m≥2.
```
Call a pass 0 and a fail 1. The marked input always passes, while an input with x_i=q fails every query not labeled i. Ask t+1 queries with distinct labels. Let a be the number of failures; reject if a>t.

- If a=0, any compatible bad point must have a saturated coordinate among the initial labels, and must already have spent all t errors. Ask t+1 queries labeled by one coordinate outside the initial set (use distinct m). They necessarily fail on each compatible bad point. The marked input cannot produce t+1 failures.
- If 1≤a≤t, ask t+1 queries with distinct labels disjoint from the labels of initial reported passes. There are enough labels: q−(t+1−a)≥t+1. For a saturated coordinate i, let s=1 if its label occurred at an initial reported pass, else 0. A candidate bad input has already spent at least t+1−a−s errors, since only a pass at its own label could be truthful. In the final bank i is used k_i times, with k_i+s≤1. The reported final failures thus number at least t+1−k_i−(a−1+s)≥t+1−a. The marked input can produce at most t−a failures there. This remains valid for bad points with multiple saturated coordinates: take any one of them.

Distinct m in a repeated-label branch are different physical comparisons; the proof never demands rereading a physical bit. For the fixed formula, ceil(q(2t+1)/(q−1)) equals 2t+3 at q=2t+1 and 2t+2 at q≥2t+2. This proves a genuine one-query saving precisely at the critical simplex size within this regime, not a stronger arithmetic assertion about the actual prime edge.
