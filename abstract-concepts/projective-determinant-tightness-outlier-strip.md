# Outliers need positive mass to improve the projective half-disk bound

The [bounded-frame proof](https://github.com/eliottcassidy2000/abstract-structures/blob/2ce305f928f366eb2bf655b845bfe3873258e3e0/abstract-concepts/projective-determinant-half-disk-optimal-density-and-bounded-frames.md) and [independent continuum proof](https://github.com/eliottcassidy2000/math/blob/b376294ab464faff98a6c11f0321ce984466840a/research/absolute-shtuka-projective-continuum-disk-optimality.md) leave a weaker, sufficient compactness question: can one keep *almost all* points in bounded charts? It is not necessary to bound the largest representative.

**Tightness theorem.** In each N-frame choose a single integral unimodular chart. If for every ε>0 there exists A≥1 such that at most εN directions in these charts eventually have norm > A√N, then the liminf of
```
E_N = (2/N²) Σ_(i<j) log(|det(v_i,v_j)|/N)
```
is at least c_disk=log(π/6)−1. In fact the conclusion also holds if the chart is allowed to depend on ε, since each ε gives a bound on E_N and the energy is chart-invariant.

**Proof.** Fix A and separate the m inner points from the k=N−m outer points. Pass to a subsequence attaining the liminf and along which k/N→q≤ε. The inner block, viewed as an m-frame in the same chart, satisfies the bounded-chart theorem because A√N=O_ε(√m). Writing its contribution with the N-normalization gives a liminf at least (1−q)²[c_disk+log(1−q)]. The [balanced local product bound](https://github.com/eliottcassidy2000/math/blob/adcc06e29aa8a1e6906698d30cbc1adb17ab3f1b/research/absolute-shtuka-balanced-local-product-second-order-constant.md) gives `E_k ≥ −D` for an absolute D, enlarging D for finitely many small k. The outlier-outlier contribution is therefore at least `−D(k/N)² + [k(k−1)/N²]log(k/N)`, understood as zero if k=0.

For an outer point w, restrict inner points v by `|det(w,v)|≤δN`. Their disk has radius A√N, and the strip has half-width δN/|w|. Enclosing unit squares in a slightly expanded disk and strip bounds their number by
```
O((A√N+1)(δN/|w|+1)) = O(δN + A√N),   0<δ≤1,
```
with an absolute implied constant, because |w|>A√N. Integrate δ=e^(−s) from s=0 to log N: the sum over inner points of the negative part of log(|det(w,v)|/N) is O(N+A√N log N), uniformly in the outlier's length and direction. The cross block thus has liminf ≥−Kq for an absolute K, independent of the cutoff A. This independence matters: the required cutoffs can explode as ε→0. First take N→∞ at fixed cutoff, then send ε→0. The normalized outer penalty tends to zero. ∎

Consequently a sequence improving the disk coefficient by a fixed η>0 has a positive fraction of escaping directions along that subsequence, uniformly over every fixed cutoff and integral chart for large N. Bounding the tallest vector is unnecessarily strong, while finding a few unbounded exceptions does not test the conjecture. The result neither proves compactness of an optimizing sequence nor determines the unrestricted determinant coefficient. The three archive transfers underpinning this test are documented in the linked bounded-frame card.
