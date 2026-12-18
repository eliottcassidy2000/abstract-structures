# The finite singleton clock has an exact clean latency for a chosen candidate

In the [finite singleton inventory](https://github.com/eliottcassidy2000/math/blob/99b1971236c7f353e13ee116d49588e1527e9f1c/research/gilbreath-parity-clock-finite-inventory-adaptive-law.md), assume its pairwise feasibility condition and that fresh probes may be chosen in any order. Fix candidate i before designing the decoder. For each rival j put b_j=r_j+1. Then the least number of reads on the honest, nonerased transcript of i, compatible with the optimal overall worst-case bound, is
```
L_i = a_i + sum_(j≠i) max(0,b_j−a_i),
a_i = min(c_i, max_(j≠i) b_j).
```
This optimizes latency for one specified candidate, not all candidates simultaneously. Nor does it permit choosing the chronological order of physical prime gaps.

On the honest path for i, a rival j spends one lie exactly when a query of type i or j is read. If a is the number of i reads and x_j the number of j reads, elimination of every rival requires a+x_j≥b_j. Since the stock is finite, permitted a also requires a≥max_j(b_j−c_j), and a≤c_i. Pairwise feasibility gives c_i+c_j≥b_j and hence a_i is feasible. The objective a+Σ max(0,b_j−a) is nonincreasing up to the largest b_j: for each additional i read before that point at least one j read is saved. After that point the objective increases. This proves the lower bound and gives an initial query bank attaining it on the honest path.

To keep the protocol worst-case optimal on every other path, query that initial bank in any order, skipping probes that no longer separate live candidates and stopping when just one survives. If the bank ends with ambiguity, continue with any remaining useful reads. The [pair reserve invariant](https://github.com/eliottcassidy2000/math/blob/99b1971236c7f353e13ee116d49588e1527e9f1c/research/gilbreath-parity-clock-finite-inventory-adaptive-law.md) applies to every used query and to skips of uninformative queries. Every used query reduces the total remaining live lie allowances plus erasure allowance plus number of live candidates minus one, so the original sharp worst-case bound is retained. On the honest i path the initial bank suffices by construction.

For the width-35 example with stocks (10,6,3) and four lies per candidate, the three possible prioritized honest latencies are 5, 5, and 7, while the guaranteed noisy budget stays 14. The third candidate lacks two copies of its own singleton test; each missing copy has to be replaced by one test against each rival. This is an unordered prepared-read result, separate from the exact chronological deadline 26.
