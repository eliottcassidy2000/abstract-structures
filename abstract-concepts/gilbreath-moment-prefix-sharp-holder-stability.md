# Sharp stability for exact-moment / prefix recovery

The [exact prefix crossing law](https://github.com/eliottcassidy2000/math/blob/1e81bb15931be8ac1854faf9fb300c99d193ce50/research/gilbreath-moments-exact-prefix-recovery-legendre-crossing.md) says the first k+1 moments recover a sorted list when only k prefix cuts are missing. Here the same envelope gives a sharp Hölder exponent even with noisy measurements.

Normalize the lists x,y to [0,1], assume equal total, and write Δ_j for the difference of their degree-j power sums. Suppose |Δ_j|≤ε for j=2 through k+1, and all but at most k prefix discrepancies are bounded by δ. Let D be the largest absolute prefix discrepancy. For k≥1 one has
```
Exact known cuts (δ=0):  D ≤ 4k ε^(1/(k+1)).
Noisy known cuts:        D ≤ 8n (ε+δ)^(1/(k+1)).
```
Each coordinate differs by at most 2D. The constants displayed are convenient, not optimized. The exponent 1/(k+1) cannot be increased uniformly, already with δ=0 and known cuts in any prescribed set of positions. With k=0 the known-cut bound is D≤δ directly.

## The envelope preserves maximum discrepancy

Use H(t)=sum (t−x_i)_+−sum (t−y_i)_+, compactly supported in [0,1]. Each hinge sum is the envelope of the prefix lines i t−A_i or i t−B_i, so |H|≤D. Conversely a prefix line of either envelope is active somewhere (on the interval between its two sorted neighbors, possibly a point). Choose the envelope whose relevant line has larger intercept deficit in the maximizing discrepancy. Evaluating at that active point gives the reverse inequality, so ||H||∞=D.

H has Lipschitz constant n. When δ=0 this improves to k: if at some t the derivatives of the two sums are ranks a>b, then from rank b+1 through a the coordinate differences all have the same strict sign. Thus these a−b+1 successive prefix discrepancies are pairwise distinct, at most one is zero, and a−b≤k. The same applies with opposite signs.

## A polynomial rules out hidden large oscillation

The strict-sign crossing argument applies verbatim at threshold δ. A point with H>δ must use a winning slope i whose prefix discrepancy is less than −δ; a point with H<−δ uses a slope with discrepancy greater than δ. Since the slopes on the combined envelope are nondecreasing, there are at most k alternating high excursions. Choose a polynomial P of degree ℓ≤k−1 with one root between each alternate excursion, and orient it so PH≥0 wherever |H|>δ. Its roots are in [0,1], so |P|≤1 there and the sum of absolute coefficients is at most 2^ℓ.

Let L be the Lipschitz bound, k for δ=0 and n otherwise. Unless D≤2δ already, about a point of maximum absolute value the interval of radius ρ=D/(2L) has |H|≥D/2; it stays in [0,1] because H vanishes at the endpoints. Each chosen root has distance at least ρ from every point in this interval: a root lies where |H|≤δ, and the maximum can only fall that far at distance at least (D−δ)/L. For δ=0 the claimed radius works. For δ>0 use instead ρ=D/(4L): the root distance on the interval is then at least ρ. Thus the interval contributes at least D ρ^(ℓ+1) to the signed integral, while possible negative contribution outside high excursions is at most δ. On the other hand,
```
∫ t^j H(t) dt = Δ_(j+2) / ((j+1)(j+2)),
|∫ P H| ≤ 2^(ℓ−1) ε.
```
For δ=0 use ρ=D/(2k), giving D^(ℓ+2) ≤ 4^ℓ k^(ℓ+1) ε. In the noisy case use ρ=D/(4n), giving D^(ℓ+2) ≤ (4n)^(ℓ+1) (2^(ℓ−1)ε+δ); taking roots and using ℓ≤k−1 gives the stated bound when ε+δ≤1. When ε+δ≥1 both bounds are immediate from the Lipschitz bound and compact support.

For the sharp exponent, the real sharpness construction in the exact note yields two distinct lists with the same prescribed cuts and first k moments. The next moment differs by exact recovery. Scale both lists by τ. The largest discrepancy scales as τ and the only nonzero measured moment difference as τ^(k+1). This applies to the uniform normalized problem, not to a single fixed prime window.

This is a quantitative finite inverse statement, not an assertion that actual prime moments identify Gilbreath’s left boundary.
