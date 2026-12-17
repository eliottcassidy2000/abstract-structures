# On the rare frontier scale the Gaussian still factors out

For a uniform protected smallest ternary bank on one branch of m=2^d panels, let R_d be the number of removable masks (the maximal selected cylinders) and K_d the number of selected internal pure masks. The [rare frontier cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/be148124f249c3c1853991dc4332501d8419bca7/research/project03-removable-frontier-critical-cutoff.md) and the [internal Gaussian](https://github.com/eliottcassidy2000/abstract-structures/blob/43c285a5173299c78d83d4bb7c82f0e482d989d4/research/project03-optimal-bank-internal-probe-gaussian-law.md) compose at the rare-event scale itself. For u≥0 and real v,
```
d E[(1−exp(−u R_d/d²)) exp(iv (K_d−E K_d)/sqrt(m))]
  → sqrt(u) tanh(sqrt(u)/2) exp(−σ² v²/2).
```
Thus even those rare banks whose removable frontier is on the quadratic depth scale show the same Gaussian law of the internal count. Mere unweighted asymptotic independence would not establish this.

## Cut just above the bottom, without losing the rare weight

Expose all choices down to, but not including, subtrees of size S=2^L, where L=ceil(2 log₂ d). The removable frontier is found by descending into both children until the first selected mask on each path. Its expected number of live nodes at any level is at most one, because a covered node continues to both children with probability `(s−1)/(2s−1)<1/2`. Therefore deleting the bottom L+1 levels changes the expected frontier size by at most L+1. In the weight `d(1−exp(−u R_d/d²))`, the L¹ change is at most u(L+1)/d=o(1). Call the truncated weight Z. It is measurable at the cut, bounded by d, and has bounded mean by the known rare cutoff law.

Conditional on the information at the cut, the m/S lower blocks are independent uniform open or covered banks. Each leaf-count fluctuation in a block is bounded by S. Both types have variance `(σ²+o(1))S`; this is the same finite variance formula, with the root's type affecting only vanishing terms. Taylor expanding their centered characteristic functions incurs total third-order error O(S²/sqrt(m)) and gives the factor `exp(−σ²v²/2)+o(1)` uniformly in the cut configuration. Uniformity matters: the cut law has been weighted by its rare frontier, not sampled as a typical cut.

There is still a random conditional mean. If A is the number of open blocks at the cut, the conditional mean of the final count differs from its unconditional value by `(A−EA)/(2S−1)`, via the telescoping propagation in the internal-count proof. Also Var(A)≤m/S. If Δ denotes that conditional mean shift divided by sqrt(m), then `E Δ²=O(S^−3)`. Since `EZ²≤d EZ=O(d)`, Cauchy–Schwarz gives `E[Z|Δ|]=O(sqrt(d)/S^(3/2))=o(1)`. Thus the mean phase can be removed even under the rare weight. Multiplying the uniform Gaussian factor by EZ and restoring the omitted L+1 levels gives the formula.

## The weighted frontier itself has an explicit density

On x>0, the limiting rare frontier measure `d Pr(R_d/d²∈dx)` has density
```
4 sum_(j≥0) λ_j exp(−λ_j x),   λ_j = π²(2j+1)².
```
Indeed its 1−e^(−u x) transform is `4u Σ_j(λ_j+u)^−1 = sqrt(u)tanh(sqrt(u)/2)`. To see the identity without any inversion convention, solve f''=u f on [0,1/2] with f'(0)=0 and f(1/2)=1. Then f'(1/2)=sqrt(u)tanh(sqrt(u)/2). Expand 1−f in the mixed Neumann/Dirichlet eigenfunctions cos((2j+1)π x). The coefficients are `4u(−1)^j/[π(2j+1)(λ_j+u)]`; differentiation at the right endpoint gives the indicated absolutely convergent series. The measure is locally finite on x>0; its first moment is one half. The joint rare measure with the centered internal count is the product of this density and the centered normal measure of variance σ². For a finite-measure justification, multiply by 1−e^−x: Laplace-Fourier transforms then follow by taking differences of the displayed limits at u and u+1, and distinguish the measures. This proves the product assertion on every compact region bounded away from x=0.

The cut keeps the same physical frontier while the lower blocks supply the Gaussian read. The [protected-branch atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/780fd506b1012c10dc36044844e630ff223ad8ff/research/project03-ternary-one-error-optimum-complete-bank-classification.md), the [marked conditional tilt](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md), and the [moving-cap Gaussian boundary](https://github.com/eliottcassidy2000/math/blob/cafe6b27ed805e7643ed8ad830a5a154ec12a6fe/research/gilbreath-pascal-moving-order-gaussian-crossover.md) describe distinct reasons an endpoint correction can remain visible. Here one scale carries a rare spectral measure while the other supplies an independent normal factor. This is a probability law on uniform finite physical banks, not an occurrence or height statement about a particular arithmetic rotation.
