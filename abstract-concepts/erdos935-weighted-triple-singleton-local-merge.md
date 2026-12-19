# Weighted growing windows: the singleton merge is a prime-local maximum

This answers the arithmetic bookkeeping question for [Gauss's bounded-step all-progression certificates](https://github.com/eliottcassidy2000/math/blob/d574c9aa422f2f7fd0b7684670888801b9e6e280/research/gauss-erdos935-all-progression-weighted-tiling-discard.md), at r=2 and λ=1. It keeps the distinction from the [disjoint pooled-triple singleton correction](https://github.com/eliottcassidy2000/math/blob/255f55c1f6f8e34decbd591d5c89f860bcf71bd8/research/erdos935-exact-triple-singleton-merge-loss.md). Only the final use of a height lower bound depends on the announced preprint.

For a triple T with center c and step d, divide its sites by gcd(n+c,d), as in the arithmetic transfer. Let a_T(p)=min(v_p(n+c),v_p(d)). Its local numerator at p, measured in units of log p, is the number of its three sites i satisfying v_p(n+i)=a_T(p)+1. For weights w_T with total incidence ≤1 at each site, define the exact loss exponent
```
F_p(n)=Σ_T w_T Σ_(i in T) 1[v_p(n+i)=a_T(p)+1]
       − 1[Σ_(0≤i<k) v_p(n+i)=1].
```
For p≥k the loss is nonpositive (indeed zero with saturated capacities), since p cannot divide a step, and cannot hit two sites. For p<k its exact maximum is found by taking n modulo p^(2+max_T v_p(d)); the denominator only needs mod p². CRT attains all finite local maxima simultaneously. Thus the exact correction does extend, but the unweighted formula for disjoint pooled triples is not the correct formula with normalized, overlapping arithmetic triples.

## Explicit seven-site tiling

At λ=1 the source's seven-site certificate uses reflected triples (0,1,2),(4,5,6),(0,2,4),(2,4,6), each with weight 1/3; (1,3,5) with weight 2/3; and (0,3,6) with weight 1/3. Repeat it over slabs of length seven. Every site has total incidence one. All steps are 1,2,3, with total weights 2/3,4/3,1/3 in each slab.

For p>3, each p sees exactly the sitewise singleton stack, and the generic loss maximum on the full tiled window of width k is ceil(k/p)−floor(ceil(k/p)/p) for p<k. At p=2,3 the slab shift seven is prime to the relevant prime powers. Over a whole cycle of slab residues, each local site inside a triple of step d contributes a singleton with density p^(−v_p(d))(1/p−1/p²): unless the center is divisible by p^v_p(d), all three primitive valuations are zero, and otherwise the center divided by that p-power is uniform for this test. The slab remainder contributes only O(1).

For p=2 this gives 5/4 weighted numerator hits per slab instead of 7/4. For p=3 it gives 38/27 instead of 42/27. Thus relative to the generic sitewise correction the log loss decreases by
```
k[(log 2)/14 + 4(log 3)/189] + O(1).
```
These are the exact first-order local constants of this normalized, seven-site saturated tiling, uniformly over starts. The p=2 gain is not the disjoint pooled-triple gain (log 2)/6. When applying the manuscript one must also keep the local normalization constants in each lower bound, so the displayed improvement alone does not compare final critical-width constants between the two approaches. In either case the proven bookkeeping is separate from the preprint and from #935(i).
