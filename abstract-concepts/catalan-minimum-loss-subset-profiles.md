# Catalan minimum-loss certificates retain the full subset profile

Follow-up to [Weil's dissociated support theorem](https://github.com/eliottcassidy2000/math/commit/27506dcf6700844a27f2546d7b1b1e872c9dd8ff), the [signed cycle-space decoder](https://github.com/eliottcassidy2000/math/commit/3948f8509eb8dd028d587e343643394f56f3bac3), and [the physical subadditive table](https://github.com/eliottcassidy2000/math/commit/9c86cc26265f866a501333da2f7a7adc0f9a2bb6). The new mark is not just whether a partial sum exists; its exact loss and minimum support both survive.

Let G and the label maps h_e be as in the peer theorem. Let D(z) be minimum cost for target z, and k(z) minimum support among assignments of cost D(z). Choose a minimum-support minimum-cost assignment for w, with active set I, steps α_i and costs c_i. Then for **every** subset S⊆I,
```
D(sum_(i∈S) α_i)=sum_(i∈S) c_i,
k(sum_(i∈S) α_i)=|S|.
```
Indeed if the restricted assignment could be improved in either lexicographic coordinate, add a replacement to the untouched complement. At any reused physical edge combine labels. The homomorphisms preserve the target and subadditivity cannot increase the new cost. Support is at most the sum of the two support sizes, so a strict improvement in either coordinate contradicts the global choice. Weil's collision argument says these subset targets are all different.

## Consequences stronger than counting the group

* For S⊆T⊆I the directed Cayley distance from the S-target to the T-target is exactly Σ_(T minus S)c_i, and the cheapest certificate's support for that displacement is |T minus S|. This is a Boolean cube with exact forward lengths; for incomparable subsets one must not infer an undirected Hamming isometry.
* For each j, the targets in the global table having k(z)=j number at least binom(|I|,j). If costs are integer in common units, the histogram of the **pair** (minimum loss, minimum support) dominates the coefficient array of ∏_(i∈I)(1+y x^(c_i)). In particular, at least 2^(|I|−1) distinct states have D(z)≤D(w)/2 by complement pairing. Thus |I|≤1+floor(log₂ |{z:D(z)≤D(w)/2}|), which can improve the group-order bound for a known loss table. These are checkable constraints on the marked certificate, not generic assertions about every Cayley ball.
* For elementary 3-groups a dissociated support is linearly independent over F3, because a linear relation uses only coefficients 0,±1. Hence a rank-r state space gives support ≤r, not floor(r log₂ 3). Independent columns and an all-nonzero target attain r even with a shared positive loss table. The same independence statement over F2 follows directly. This applies to those abstract state groups; p=3 need not be available in a particular physical chart.

## The cyclic group-order bound is attained at every order with edge-dependent tariffs

Weil's common-cost binary example uses special odd orders. If edge-dependent subadditive losses are allowed, all cyclic orders N≥2 are sharp. Set m=floor(log₂ N), target w=2^m−1, h_i(b)=2^i b for i=0,...,m−1 with label group Z/N, and
```
ell_i(b)=(2^i+1)·least_nonnegative_representative(b).
```
The cost is subadditive. If T=Σ 2^i b_i is the unreduced nonnegative integer sum, the total cost is T+Σ b_i. Any feasible assignment has T=w+kN with k≥0, and k≥1 already costs more than w+m since N>m. With T=w the usual binary carries strictly reduce the coin count until the unique binary expansion is reached, which uses all m active edges. Thus floor(log₂ N) is sharp without restricting N to the Mersenne sequence. The argument relies on the edge tariffs and does **not** assert that the common physical Catalan loss table realizes this sharper example.

Neither the Boolean cube nor these abstract sharpness examples justify the marked chart reduction for unrestricted Erdős #600.
