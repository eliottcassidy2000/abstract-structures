# Linear-time deadline DP rows and an exact fixed-span extremizer

The [log-kernel derivation](https://github.com/eliottcassidy2000/abstract-structures/blob/bdcd992e6356cf8c863901f7e66e37e48e2ce0e9/abstract-concepts/nested-deadline-capacity-sharp-log-loss-and-monge-menu.md) independently agrees with [the new log-grid result](https://github.com/eliottcassidy2000/math/blob/930dd3cede44c40da6051419696f621c20e67fa5/research/littlewood-gilbreath-deadline-log-grid-sharp-capacity.md): the increment for a positive log gap d is `φ(d)=2 sinh(d/2) exp(−(d/2)coth(d/2))`. It is strictly concave and increasing, with φ(0)=0. The first edge contributes one. Here are two further consequences for the nested model, neither of which estimates prime-induced masses.

## O(km), not O(km log m), for an unanchored finite menu

Let x_b be the increasing log masses, V(i) the previous DP row, and construct a rectangular comparison oracle with rows b (endpoints) and columns i (reachable predecessors). Discard entire rows b with no valid predecessor. Define

```text
A(b,i) = V(i)+φ(x_b−x_i), if i<b;
         −i−1,            if i≥b.
```

All valid values are positive. The strictly decreasing sentinels are essential: do not replace the invalid triangle by tied negative infinities. For b<c and i<j, if A(b,i)≤A(b,j), both i and j are valid at b. Indeed, if j is invalid, either i is valid and positive or both are invalid and the sentinels strictly prefer i. When both are valid, concavity implies that A(c,j)−A(c,i) is at least A(b,j)−A(b,i): the farther-left predecessor's log gap is larger, so its gain from advancing the endpoint is no larger. Thus this filled oracle is totally monotone for row maxima, and its row maxima are always legal.

The [Aggarwal–Klawe–Moran–Shor–Wilber matrix-search theorem](https://research.ibm.com/publications/geometric-applications-of-a-matrix-searching-algorithm) finds all row maxima in linear time in the sum of the dimensions. Apply it to each DP row after initializing one retained deadline with value one. This gives **O(km)** weight evaluations and comparisons for the best k-deadline menu of m available masses. It uses the usual real-arithmetic model, not an assurance about floating-point ties. Record the winning predecessor per state if reconstruction is needed.

## Sharp loss at fixed log span, if all coarse gaps are bounded

Let L be the total log span between retained endpoints, and assume **every positive coarse gap** is at most δ>0. Put q=⌊L/δ⌋, r=L−qδ. The exact supremum of capacity lost, over fine and coarse menus with those conditions, is

```text
log[(1+L/e)/(1+q φ(δ)+φ(r))].
```

The numerator is attained in the limit of arbitrarily fine subdivision, from the exact integral on each edge. For the denominator, concavity says moving mass from a smaller interior gap into a larger one does not increase their sum of φ values. Continue until the smaller is zero or the larger is δ. This leaves q full gaps and at most one remainder and proves minimality. That coarse partition is itself feasible (omit a zero remainder). This sharp expression is for all-gap control, not a claim that the original binning procedure constrains its unchanged inter-bin gaps.

A complementary statement for incremental choices: with both endpoints fixed, inserting a log mass with neighboring gaps a,b raises exponentiated capacity by φ(a)+φ(b)−φ(a+b), increasing in each of a,b by concavity. With more points already retained both gaps shrink; hence the gain decreases. The same is true for log capacity because the denominator before insertion increases. Both objectives are monotone submodular on the optional masses. Greedy therefore gets at least 1−(1−1/s)^s of the best improvement over the fixed-endpoint baseline using s additional points: at each step some point of the optimal set supplies at least a 1/s share of the remaining improvement. This does not claim that one nested sequence of greedy menus attains all exact optima.

Archive bridges: [staircase boundary bookkeeping](https://github.com/eliottcassidy2000/math/blob/83ad66be0d84e132a8e54696b25556fa5bc820a5/05-knowledge/results/staircase_source_sink_s164.out) motivates retaining invalid endpoint order explicitly; [Beatty–Pell address/carry](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md) separates a useful arithmetic address from its visible label, here log spacing from raw rank; [source-conductor collision multiplicity](https://github.com/eliottcassidy2000/math/blob/e34b69dcad1eff43cfef2a809e06a4c4bda84a21/05-knowledge/results/source_conductor_collision_multiplicity_20261020/ACTUAL_SOURCE_CONDUCTOR_AND_COLLISION_MULTIPLICITY.md) motivates charging actual gap weights rather than counting omitted deadlines.
