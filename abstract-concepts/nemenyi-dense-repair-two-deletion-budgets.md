# Counting deleted loops twice enlarges the deterministic dense band

Keep every pair loop and choose distinct h-loops, for fixed odd h≥3. Put R=binom(n−1,h−1) and
```
alpha_h = [1−(1−2/h)^h]/2.
```
For every fixed ε>0 and sufficiently large n, the sharp budget at distance n−1+R−s is ceil(n(R−s)/h) throughout 0≤s≤(alpha_h−ε)R. This gives an elementary deterministic existence proof for this dense band, alongside the [eventual all-distance orbit proof](https://github.com/eliottcassidy2000/math/blob/977d6b6aab213688c44ab5aa3a701e674ac1295b/research/nemenyi-fixed-odd-loop-length-complete-eventual-distance-law.md). In fact **every** deletion bank of floor(ns/h) loops with maximum deleted degree at most s works here.

Use [degree balancing](https://github.com/eliottcassidy2000/abstract-structures/blob/7539400d327d7f54d3e93c34bbeffeffe50af827/abstract-concepts/nemenyi-dense-odd-hyperedge-repair.md) to obtain such a deletion bank. A support of size k loses at most min(k,n/h)s reports: count at most s per marked vertex, or count all deletions, whichever is smaller. The singleton lower bound for the retained bank is unchanged. The point is to show that the full-bank excess over W(1)=n−1+R pays for (min(k,n/h)−1)s.

Let x=k/n and f(x)=[1−(1−2x)^h]/2. Sampling h vertices independently with replacement gives probability f(x) of an odd hit. Sampling without replacement changes this probability by at most O_h(1/n) by coupling and bounding the chance of a repeated vertex. Consequently the complete h-loop weight is (nR/h)f(x)+O_h(R), uniformly. On [0,1/h], f is concave with f(0)=0, so f(x)/(hx)≥f(1/h)=alpha_h. On [1/h,1] it is increasing, because h is odd. Thus the full-bank excess is at least alpha_h R min(k,n/h)−O_h(R). When k≥sqrt(n), the ε margin absorbs the uniform error for sufficiently large n. When 2≤k<sqrt(n), loops meeting the support once give k binom(n−k,h−1)≥k R(1−O_h(1/√n)), so the excess is at least (k−1)R(1−O_h(1/√n)); the pair-count contribution is no smaller than at the singleton. At k=1 the budget is exact.

For triples alpha_3=13/27, so the allowable deleted degree is (13/54−o(1))n², versus (1/8−o(1))n² from the earlier per-vertex-only estimate. No optimality claim for this universal deletion guarantee. The analytic transition occurs at support ratio 1/h, where the local and total deletion budgets cross, not at the spacing of the cyclic orbits.
