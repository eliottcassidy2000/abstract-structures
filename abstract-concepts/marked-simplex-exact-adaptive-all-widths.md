# Marked simplex: exact adaptive threshold budget at every dimension

Use the [marked simplex model and fixed-bank bound](https://github.com/eliottcassidy2000/abstract-structures/blob/e20698b049d252225bc528c86d2cb042aee8d3e1/abstract-concepts/marked-simplex-threshold-distance-sharp-budget.md). There are q≥2 coordinates, the mark is (1,...,1), and every bad input has a coordinate equal to q. The bad set contains the q corners q e_i. Answers on the other unmarked inputs are unspecified. Comparisons are linear threshold tests; the t wrong reports and e flagged erasures are bounded per run, even for adaptively chosen reports. Count physically separate comparisons, not necessarily distinct Boolean truth tables on this finite grid.

**The exact adaptive worst-case number is**
```
2t + 1 + ceil((t+1)/(q−1)) + e
= 2t + 2 + floor(t/(q−1)) + e.
```
This extends the [q=2t+1 diagonal](https://github.com/eliottcassidy2000/abstract-structures/blob/9a0f4ba301c2d8acfb9d943313aeb60adfd24c50/concepts/exact-vs-noisy-traces/marked-simplex-adaptive-threshold-budget.md) without assuming that a first negative necessarily spends the lie budget.

Set a=ceil((t+1)/(q−1)) and s=t+1+a. Ask paired-complement comparisons: omit coordinate i and ask
```
m * sum_{j ≠ i} x_j + x_i <= m(q−1)+1,   m≥2.
```
Rotate the omitted coordinate **on yes only**. Retain the same omitted coordinate on no or erasure, using a fresh m if needed. Reject at t+1 no reports. Accept at s yes reports. Indeed, among the s yes reports each coordinate is omitted at most ceil(s/q)≤a times. If coordinate j equals q, at least s−a=t+1 of those yes answers were corrupt, because all probes including j are honestly no. The marked point cannot have t+1 no reports. After s+t+e probes one terminal condition is forced.

For optimality first expend all e erasures. Relabel the truthful answer of the mark as yes at every node, and follow the all-yes branch for r=t+a=s−1 probes. A halfspace containing the mark necessarily contains at least one corner, by the barycenter identity. Since r>q(a−1), some corner was given a truthful yes at least a times. That corner has used at most r−a=t lies to match the prefix. In particular an earlier leaf is impossible: the same counting argument applies by extending an assumed leaf arbitrarily to length r; the candidate compatible at length r was already compatible earlier. In the remaining t queries an adversary can follow this corner truthfully. The mark can absorb every disagreement as one of its still unused t lies. Thus at least one more query is required, giving e+r+t+1.

Example: with three coordinates and three wrong reports, the adaptive budget is nine versus eleven fixed; in the two-coordinate case the adaptive budget is 3t+2+e versus 4t+2+2e fixed. Another useful comparison: no majoritarian vote across coordinates is needed; only confirmed yes reports advance the cyclic position. This is a marked-certificate theorem. It does not recover every good input, distinguish any two bad inputs, or recover the underlying prime-wall history.
