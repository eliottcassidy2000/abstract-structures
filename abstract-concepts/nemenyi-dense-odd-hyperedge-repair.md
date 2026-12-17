# Dense optimal repair extends from triples to every fixed odd loop length

Fix an odd integer h≥3. Keep every pair loop on n binary marked holes, and allow distinct added loops enclosing exactly h holes. Let R=binom(n−1,h−1). For all sufficiently large n depending on h, and every integer 0≤s≤floor(R/(h·4^h)), the exact minimum number of h-loops for distance n−1+R−s is
```
ceil(n(R−s)/h).
```
This extends the deletion argument for the [triple bank](https://github.com/eliottcassidy2000/abstract-structures/blob/8b910fa1a1b8085e0fef6f08f7f8f0418ebcb2f8/abstract-concepts/nemenyi-dense-optimal-triple-banks-all-orders.md) to arbitrary fixed odd cardinality. It is a dense band, not a claim about the entire distance range for h≥5.

For support size k, the full bank has distance contribution
```
W(k) = k(n−k) + Σ_(j odd) binom(k,j)binom(n−k,h−j).
```
The singleton gives W(1)=n−1+R, and gives the necessary lower bound on the budget. The useful estimate for the deletion argument is W(k)≥W(1)+(k−1)cR, where c=1/(h·4^h), uniformly for all k≥1 once n is large.

For k≤n/2, the j=1 summand is at least k binom(floor(n/2),h−1)≥4c kR. For k>n/2, odd h allows the j=h summand, at least (k/h)binom(floor(n/2)−1,h−1)≥4c kR. Both eventual inequalities follow from the ratio of the binomial coefficients to R tending to 2^(1−h), which exceeds 4c h. In particular, for k≥ceil(1/c), (4ck−c(k−1))R≥3R≥W(1) for large n. For the finitely many remaining k≥2, binom(n−k,h−1)/R→1, so W(k)≥(3/4)kR for large n simultaneously. Since (3/4)k≥1+(k−1)/4 for k≥2 and c<1/4, this exceeds W(1)+(k−1)cR eventually. The singleton is exact.

Now delete floor(ns/h) h-sets with maximum degree ≤s. The balanced set is obtained by minimizing the sum of squared degrees at that cardinality. If two degrees differ by at least two, take the higher-degree vertex u and the lower-degree vertex v. Among selected sets containing u but not v, at least one replacement u→v is unselected, by comparing the two lists of (h−1)-sets. That switch strictly improves the squared sum. Thus degrees differ by at most one and their maximum is at most s. A deleted odd report on support k uses at least one selected vertex, so at most ks such reports disappear. The margin above W(1) pays for all but s of them, proving the distance. The number left is exactly ceil(n(R−s)/h).

The parity condition cannot be dropped: when h is even, all pair and h-loop reports vanish on the global complement difference. In tournament language the pair register sees only cut switching, and an odd loop distinguishes the two marked lifts. At dense scales the transfers are local and degree-balanced; pentagon rebracketing supplies neither that mark nor a new probe.
