# The marked removable spine has a stopped immigration limit

Sample uniformly over (optimal protected cover, marked removable mask), as in the [exact uniform-depth decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/ff66501439af51e61ab2e5d43bc65ea250724b2f/research/project03-depth-marked-size-biased-removable-frontier.md). Let J be the marked depth in a binary tree of depth d, and reveal the sizes of the side frontiers in order down the marked path. Scale depths by d and each size by d². The limiting mark depth T is uniform in [0,1]. Conditional on T=t, the cumulative side-size process has **independent increments stopped at t**. An increment on [a,b] has Laplace transform
```
exp(− integral_[a,b]∩[0,t] sqrt(u) tanh((1−r)sqrt(u)/2) dr).
```
In particular its total scale reproduces the earlier marked-depth cosh ratio. The internal-probe Gaussian is independent of the mark depth and of all these limiting increments under this **size-biased physical sampling**, not only under a bounded Fourier test of the unmarked frontier.

## Conditional side loads

At depth j, the side frontiers are independent and have depths d−1,…,d−j. The marked gate itself contributes 1, negligible after scaling by d². The uniform bounded-time Euler scheme in the [rare cutoff proof](https://github.com/eliottcassidy2000/abstract-structures/blob/be148124f249c3c1853991dc4332501d8419bca7/research/project03-removable-frontier-critical-cutoff.md) gives, uniformly for side depth `0≤i≤d`,
```
d E[1−exp(−u R_i/d²)] = sqrt(u) tanh((i/d)sqrt(u)/2) + o(1).
```
Indeed the same recursion is read after i steps rather than after d steps, and the error estimate is uniform through d. For an interval of the spine, take the product of the corresponding transforms. Replacing log(1−x) by −x costs O(1/d) since each x is O(1/d). The Riemann sum gives the increment formula, uniformly in j. Disjoint intervals use disjoint side branches. Averaging j over its exact uniform distribution proves the joint finite-dimensional limit.

The rate has an explicit jump measure: at position r<1 put c=1−r, and its density in x>0 is
```
4 c^(−3) sum_(h≥0) λ_h exp(−λ_h x/c²),     λ_h=π²(2h+1)².
```
This is the dilation of the [odd-eigenvalue rare measure](https://github.com/eliottcassidy2000/abstract-structures/blob/87607150031f19ff54be843f3984ad6027b06fd1/research/project03-joint-rare-frontier-and-gaussian-internal-probe-law.md); its integrated 1−e^(−ux) factor is sqrt(u)tanh(c sqrt(u)/2). For example the mean size increment per unit r is (1−r)/2, so the total expected normalized frontier conditional on T=t is t/2−t²/4. The displayed laws concern finite-dimensional increments, with no need for a path topology.

## Keeping the Gaussian under a marked-pair change of measure

The underlying unmarked cover now has density R_d/E R_d. From the binary frontier recursion, E R_d=Θ(d) and E R_d²=O(d³): each split occurs with probability at most 1/2, the mean is O(d), and the second factorial moment increases by at most the square of that previous mean. Thus the squared density has expectation O(d).

Cut again above lower blocks of size S=2^L with L=ceil(2 log₂ d). Under marked-pair sampling the chance that the marked gate lies below the cut is O(L/d) since J is uniform. Discard that event. For each remaining mark, truncate every side frontier at the cut as well. Even after conditioning on the entire marked path, each independent side exploration has at most one live node in expectation per level. At most d side branches lose at most L+1 levels each, so the expected loss after division by d² is O(L/d). Hence Laplace tests for finitely many increments change by o(1), and the truncated tests depend only on the revealed top and the selected marked gate.

For any such bounded test the effective density on the upper tree is bounded by R_top/E R_d, with R_top≤R_d and squared expectation O(d). Conditional on that upper tree and a mark already exposed there, lower blocks have the *original* independent open/covered distribution: no additional size bias resides in those blocks. The uniform conditional Gaussian estimate in the [joint rare-frontier theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/87607150031f19ff54be843f3984ad6027b06fd1/research/project03-joint-rare-frontier-and-gaussian-internal-probe-law.md) therefore applies. The mean shift after division by sqrt(m) has unweighted variance O(S^−3), so its absolute contribution under the L² density is O(sqrt(d)/S^(3/2))=o(1). This proves product factorization with the mark and the whole finite-dimensional immigration test.

The operation is an exact conditioning transport: first freeze a named path, then read independent physical side subtrees, while preserving the distinction between an exposed mark and a size-biased unrevealed one. It joins the [original Gaussian probe law](https://github.com/eliottcassidy2000/abstract-structures/blob/43c285a5173299c78d83d4bb7c82f0e482d989d4/research/project03-optimal-bank-internal-probes-gaussian-law.md), the [marked endpoint tilt](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md), and the [finite wheel first-hit law](https://github.com/eliottcassidy2000/math/blob/d3067f8b254b2c9a684d39b1802f7e697e996d1a/research/gilbreath-wheel-completion-poisson-law-and-span116-first-guard.md). This concerns random optimal physical gate banks, not actual projective directions of an arithmetic rotation.
