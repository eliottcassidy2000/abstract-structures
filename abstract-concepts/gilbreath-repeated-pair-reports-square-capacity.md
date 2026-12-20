# Repeated pair reports: exact multiples of four and the square-capacity correction

Extend the [trusted shallow-stage pair model](https://github.com/eliottcassidy2000/abstract-structures/blob/f1a2cdb4f254b94c06ac71d4119098430daf3093/abstract-concepts/gilbreath-two-name-trusted-stage-pair-erasure-sharp.md) to independent repeated reports. There are n≥4 names. The empty and singleton stage is trusted, and w_e is the nonnegative integer number of reports of pair e. Put B=binom(n,2) and let R_s(n) be the smallest total repeat count surviving s located erased pair reports. The results also apply to arbitrary wrong pair reports by using s=2e for e errors, or adding the erasure count for mixed corruption.

For fixed s≥1 and k=ceil((s+1)/4),
```
k(B−ex(n,C4)) ≤ R_s(n) ≤ kB.
```
Here ex(n,C4) is the maximum edge count of a graph on n vertices without a four-cycle. In particular R_s(n)=kB−O_s(n^(3/2)). At the two following thresholds more is exact:
- If s=4t−1, R_s(n)=tB exactly for every n≥4. For n≥5 the unique multiplicity pattern attaining it has w_e=t for every pair.
- If s=4t with t≥1 and every pair must be queried at least t times, the optimum is **(t+1)B−ex(n,C4)**. Even without the mandatory floor, R_s(n)=(t+1)B−Θ_t(n^(3/2)).

## Proof

The unknown signed edge weights have zero sum at each vertex after subtraction of the trusted shallow information. A nonzero such contrast with support F is invisible exactly when all its pair reports are erased, which costs Σ_(e∈F)w_e. Every square supports the alternating-sign contrast. Every nonzero contrast has at least four edges: its support has no degree-one vertex, and a three-edge triangle admits no zero-sum unsigned-incidence contrast over the reals. Thus repeating every pair k times suffices. Conversely the graph formed by edges with w_e<k cannot contain a square, since any such square costs at most 4(k−1)≤s. This gives the general bound. For a C4-free graph, the count of pairs with a common neighbor gives Σ_v binom(deg v,2)≤binom(n,2), hence ex(n,C4)=O(n^(3/2)) by convexity.

When s=4t−1, averaging the square constraints over all squares gives average edge weight at least t. Equality means that every square has the same weight 4t. Comparing the three squares on four vertices shows that the three sums of opposite edge pairs agree. This implies w_ij=u_i+u_j: fix two reference names A,B, use the four-vertex identities to see w_iA−w_iB is constant for all other i, take u_A+u_B=w_AB and u_A−u_B equal to that constant, and then recover all other u_i from w_iA. Each square has weight twice the sum of the four u_i. For n≥5 equality of all four-element sums forces all u_i equal, proving rigidity.

When s=4t, give t copies to the edges of a largest square-free graph, and t+1 to the complement. Every square receives at least 4t+1 reports, while every support with at least five edges receives at least 5t≥4t+1. This attains the asserted budget with the mandatory floor; the light-graph bound is matching under that floor, since every light edge then costs exactly t and all others cost at least t+1. Without the floor, the general bound gives an O_t(n^(3/2)) upper bound on the possible saving. For the matching lower bound, take the point–line incidence graph with vertices the q² points of F_q² and the q² nonvertical lines, for a power of two q chosen with 2q²≤n<8q², padding with isolated vertices. It has q³ edges and no square because two distinct points lie on at most one such line. Using it as the light graph supplies the required Ω(n^(3/2)) saving.

These are synthetic pair-report capacities, not a prime-frequency model.
