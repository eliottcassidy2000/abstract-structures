# Few binary gate tapes allow a low-loss path through a Gilbreath cone

Use the [cumulative gate loss bound](https://github.com/eliottcassidy2000/math/blob/c6db6a5186b0271cb75f8ba3ce0b3a05170ebeed/research/littlewood-gilbreath-binary-lane-gate-cost-and-persistent-spike.md) and the [path-independent zero-run criterion](https://github.com/eliottcassidy2000/math/blob/1dcc86b7eb4cff65e54df4bccc97499805e151b3/research/gilbreath-binary-lane-maximum-survival-zero-run.md). For T initial binary gate sites in one backward cone, denote by L(u) the least number of 1 gates on any nested-interval path ending at the full T-site interval. At its step t the gate is the Pascal XOR of the t+1 sites in the current interval, 0≤t<T. This is exactly the gate sequence encountered by a high odd-lane site traced backward. The terminal height is ≤max(1,M−L(u)) if all initial odd heights in that cone are ≤M.

For each fixed j≥1 the number of T-site inputs with L(u)=j is at most
```
  2^j     binom(T+j−1, 2j)
+ 2^(j−1) binom(T+j−1, 2j−1).
```
Use zero for out-of-range binomial coefficients. There is exactly one input with L(u)=0. Thus for fixed M≥2, any terminal height >1 is confined to **O_M(T^(2M−4))** of the 2^T possible inputs, uniformly over the choice of initial odd heights ≤M. This improves the naive union over exponential growth paths, which loses all exponential decay.

## Commuting the choices in a zero run

Write a growth path as left/right additions to a singleton, ending with the whole input interval. In two consecutive additions at opposite ends, either order reaches the same final interval. Its Pascal XOR is the XOR of the two possible middle-interval tests, by the Pascal recurrence. Hence if the final test of the two additions is zero, swapping the additions preserves the intermediate gate as well. In a run of zero-ending additions, commute until all additions of one direction precede the other. The only moves left unsorted are moves entering a gate equal to one. Given the final interval, the canonical direction sequence determines every nested support interval. Together with its gate values it determines the initial input uniquely: at each step the newly added endpoint enters with coefficient one and all other bits are known.

If the singleton gate is zero, there are j separately oriented moves into ones, and j+1 stretches of zero-ending moves. For the first stretch no left/right count is needed: its whole final interval is zero by triangular inversion, and one may simply grow all to the right from its left endpoint while keeping that final interval. In each of the remaining j zero stretches, only the number of left additions matters. For stretch lengths summing to T−1−j this gives generating function `(1−z)^(−1−2j)`. Its coefficient is `binom(T+j−1,2j)`; the isolated moves contribute factor 2^j. If the singleton gate is one, there are j−1 isolated moves and j zero stretches, all with a left-count choice, giving coefficient of z^(T−j) in `(1−z)^(−2j)` and factor 2^(j−1). When j=0, every bit is forced zero because each enlarged interval adds exactly one new endpoint.

## Scope and an exact small check

For fair independent gates a hot endpoint with bounded initial height has probability at most the polynomial bound times 2^(−T); for independent Bernoulli gates with success rate p in (0,1), replace 2^(−T) by max(p,1−p)^T. The odd-lane heights need not be random. Actual prime-induced gates are not assumed independent; in particular their long binary lanes can be very sparse, so this is a combinatorial description of the exceptional gate tapes, not a prime-density claim or a proof of the leading wall.

Exact replay of all words through T=14: compute Pascal rows a, and alongside them let c(i) store the cheapest path to that site of the row. Initially c=a; replace c(i) by (a(i) XOR a(i+1))+min(c(i),c(i+1)) at each new row. At T=14 the histogram for loads 0 through 7 is `[1,70,1005,4530,7394,3161,212,11]`, totaling 16,384. In particular 71 actual inputs have load ≤1, versus the proved upper bound 197 for that case.
