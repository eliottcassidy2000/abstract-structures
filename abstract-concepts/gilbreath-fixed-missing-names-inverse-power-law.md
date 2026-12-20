# Each fixed missing name adds one power to the inverse cost

The [co-singleton inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/ef0c5a0eadddfb64da16c2de2b1b9096bede88a2/abstract-concepts/gilbreath-cosingleton-inverse-completion-window.md) has linear cost at completion. If exactly d names are missing initially, for any fixed d≥1, the sharp amplification A_(M,d) grows as M^d, not exponentially in M. Explicitly, when (M−d)∏(1−b_p)→λ in (0,∞),
```
λ^(−d) ≤ liminf A_(M,d)/M^d ≤ limsup A_(M,d)/M^d
        ≤ exp(λ) max_(1≤r≤d) [1 / ((d−r)! λ^r)].
```
For 0<λ≤1 the maximum is λ^(−d), so the bounds approach the same coefficient as λ tends to zero after the large-board limit. No equality at general fixed λ is asserted.

## Proof

As in the [fixed-layer shadow formula](https://github.com/eliottcassidy2000/math/blob/6f9d5c6d06de18f51416cee5069b2cf95d891cd7/research/hardy-gilbreath-named-wheel-fixed-layer-inverse.md), start from exactly h=M−d surviving names. Let σ(A) be a signed mass-zero perturbation on d-sets of missing names. Define the disjointness moments m(B)=Σ_(A∩B=∅)σ(A). The final signed output at B equals q_(h,r) m(B) for |B|=r, where q_(h,r) is the probability of precisely B on any containing early state. For each d-set A, expand the indicator that all names of A are missing by inclusion–exclusion over names that are present:
```
σ(A) = Σ_(B⊆A) (−1)^|B| m(B).
```
The empty term vanishes. The triangle inequality, counting the d-sets containing each B, now gives
```
||σ||₁ ≤ max_(1≤r≤d) [binom(M−r,d−r)/q_(h,r)] · ||Kσ||₁.
```
For each fixed r, q_(h,r) is Pr(final count=r)/binom(h,r). The final count converges to Pois(λ) by the fixed factorial moments: b_p have distinct integer reciprocal denominators at least M, so replacing 1−l b_p by (1−b_p)^l in the product changes it by relative O_l(1/M). Thus q_(h,r)∼exp(−λ)λ^r/M^r. This proves the upper bound without inverting any exponentially large layer matrix.

For the lower bound, choose d disjoint pairs. Give equal signed masses of alternating parity to the 2^d ways of omitting one name from each pair, and normalize the two signs to probability laws. If an output misses both names of any pair, the signed contributions cancel for that pair by the named probability q_(h,r). If it sees one from every pair, the original sign is determined, since the one seen must have been the unomitted name. Therefore the forward TV ratio for this contrast is exactly P_d=∏(1−d b_p), the probability that every one of the d available pair names survives. Here P_d∼(λ/M)^d, proving the lower bound.

This is an inverse theorem for distributions of random guard phases, not a prime-frequency statement.
