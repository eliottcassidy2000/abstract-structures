# Adaptive certification of one mark is exactly a multicover

This extends the [marked-simplex adaptive budget](https://github.com/eliottcassidy2000/abstract-structures/blob/01ce21779fe95536f504da9abce8b708ea5fef7d/abstract-concepts/marked-simplex-exact-adaptive-all-widths.md) and its [clean-latency result](https://github.com/eliottcassidy2000/abstract-structures/blob/96e51c412784d58a41b1a0b74491c4b95ae87d45/concepts/exact-vs-noisy-traces/marked-simplex-adaptive-threshold-budget.md#clean-latency-is-simultaneously-optimal). The false inputs may have different lie budgets, and the tests need not come from a simplex.

Let there be one marked input and finitely many rivals i. A binary test is identified by the set S of rivals whose honest answer differs from the mark's. Normalize responses so the mark always says yes. For demand vector d let C(d) denote the minimum number of available sets (with multiplicity) covering each rival i at least d_i times. Assume that witness rows can be reused, or realized by distinct thresholds with identical answer patterns. Let the mark allow g wrong reports, rival i allow b_i wrong reports, and either allow e flagged erasures.

**Exact adaptive worst case:** `C((b_i+1)_i)+g+e`.

**Exact fixed worst case:** `C((b_i+g+e+1)_i)`.

**Exact clean marked latency in an optimal adaptive protocol:** `C((b_i+1)_i)`.

## Strategy and lower bound

Take a shortest multicover of demands b_i+1, in any order. Stay on the current set until a yes arrives; only then advance. A no spends one of the mark's possible lies (stop and reject at no number g+1). A flagged erasure neither advances nor is charged as a no. If the end of the multicover is reached, every rival disagreed with the observed yes at least b_i+1 times, regardless of previous noes and erasures, so accept. The worst case is at most the stated budget.

For the lower bound, emit e erasures and then the mark's honest answers for C(b+1)−1 reads. Because fewer than C(b+1) reads have been used, one rival is still within its own lie budget. Now follow that rival honestly for g more reads. That rival remains possible, as does the mark, which can afford to disagree with the entire suffix. Thus no adaptive strategy can stop at this transcript. With no faults and the mark true, terminating any sooner than the multicover is also impossible.

For fixed tests, the Hamming distance from the mark's answer vector to rival i's vector must be at least b_i+g+e+1. Otherwise erase up to e differing coordinates and choose the remaining answers to split the discrepancies between the two budgets. Conversely, greater distance precludes any ambiguous report. This is exactly the second multicover, not a bound on the distance between two rivals (no distinction is required between them).

## Closed form on a simplex

At an interior marked point of a q-corner simplex, a linear threshold agreeing with the mark necessarily agrees with at least one corner, by convexity. Every pattern separating all but one corner is feasible: use the barycentric coordinate of the omitted corner and a threshold strictly between zero and its marked value. Small variations supply arbitrarily many distinct rows. These maximal patterns suffice for the multicover. For demands d_i,
```
C(d) = max(max_i d_i, ceil(sum_i d_i/(q−1))).
```
Indeed with L total rows and o_i omissions of corner i, one needs o_i≤L−d_i and ∑o_i=L. These are feasible exactly at the displayed bound. In particular setting g=b_i=t recovers the earlier equal-budget theorem. With three corners, g=2, e=1 and b=(0,2,4), the adaptive budget is 8, the fixed budget is 9, and the clean marked input stops after 5. The two non-singleton optimal omission types can be placed first, so a clean rival needs at most g+2 (+0 erasures) reads, and some clean rival needs that many: the first answer cannot separate every corner, and g more potential disagreements still do not reject the mark.

The proof prices a marked verification decision. It does not identify which rival was present, reconstruct a Gilbreath edge, or establish a prime-wall invariant.

## A sharp trade-off between worst-case and clean-rival latency

With no erasures, fix a worst-case horizon of K+g, where K≥C(b+1). Let P(K) be the smallest cardinality of an ordinary cover that is contained (as a submultiset) in some multicover of demands b_i+1 of size at most K. Then the **least possible worst latency over honest rival inputs**, subject to that horizon, is exactly **g+P(K)**.

For the upper bound, run such a multicover with the ordinary cover at the front. A clean rival first says no by the P(K)-th query, and then keeps saying no when that test's answer pattern is reused. After g+1 noes it is rejected. For the lower bound, take the algorithm's honest yes path. Its first K tests must eliminate all rivals with their respective allowances: if one is still possible, follow that rival honestly for g more reads, keeping both it and the mark possible at the proposed deadline. If the honest path stops earlier, its whole bank already eliminates all rivals. Therefore at least P(K) reads on the honest path are necessary before each corner has disagreed at least once. A clean rival whose first disagreement is that late cannot be rejected until g+1 disagreements (or accepted at all), giving the lower bound. If flagged erasures are allowed, the same clean-latency result applies when the clean mark is separately required to finish within K and the worst-case horizon is K+g+e.

**Strict trade-off.** Take rivals A,B,C,D,E with demands (1,4,1,1,1) and available tests separating the triples ABC, BCD, BCE, ACE. An ordinary cover has size two (BCD and ACE). A four-test multicover must use tests containing B exclusively, since B needs four hits. It must therefore use all three of ABC, BCD, BCE; any pair of those misses one of A,D,E. Hence P(4)=3. With five tests, put BCD and ACE first, then use three additional B-containing tests: P(5)=2. The undominated (worst, clean-rival) pairs are exactly (g+4,g+3) and (g+5,g+2). The apparently faster clean cover cannot be completed inside the optimal worst-case budget. Ordinary simplex thresholds do not show this effect because an optimal multicover can start with two distinct omissions.

This sharpens the parallel [heterogeneous-noise multicover](https://github.com/eliottcassidy2000/abstract-structures/blob/5cea313088dbfa5e7bb8115d82606334773c6a86/abstract-concepts/marked-chart-multicover-heterogeneous-adaptive-noise.md): the multicover itself gives worst-case cost; extendable covers, not arbitrary shortest covers, govern clean-rival latency.
