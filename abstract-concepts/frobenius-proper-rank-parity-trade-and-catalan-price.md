# The final Frobenius rank digit is a parity trade, and its price is Catalan

This extends the [four-chart example with every proper-subset rank equal](https://github.com/eliottcassidy2000/abstract-structures/blob/09fa1b5d9dd447c6c9eede0beb5fca279cbf71a0/concepts/guarded-computation/frobenius-four-charts-pair-ranks-lose-repair-cost.md). The carrier here is **coordinate-split**: there is one basis in which all m charts are spanned by coordinate subsets. This is distinct from [quadratic tower failure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ba17a42bdae76d57efc67e07a92a63fa439/notes/frobenius-quantile-tower-defect-and-one-mixed-rank.md) and says nothing about cross-prime gluing. The Catalan number below is a counting quantity, not a claim about Catalan's consecutive-powers conjecture.

## Every proper rank leaves exactly one integer unknown

For each subset S of the marked orbit positions [m], let p_S be the number of coordinate axes with exactly that membership pattern. Rank of the meet on T reads
$
M_T=\sum_{S\supseteq T}p_S.
$
Here T empty gives the ambient dimension. Thus if two carriers agree on every proper intersection rank, their difference vector is necessarily
$
p_S-p'_S=(-1)^{m-|S|}a,qquad a=M_{[m]}-M'_{[m]}.
$
This is ordinary Boolean Möbius inversion, with just one omitted rank. Equivalently, the difference is a signed parity trade, and projection that forgets *any one* orbit position cancels it. Consequently **every** expression of intersections and sums using fewer than m distinct named inputs has identical rank, even if the expression mixes the two operations. If a is nonzero, nonnegativity forces ambient dimension at least |a|·2^(m−1) on each side. Equality uses the pure even and odd subsets, with |a| copies of each.

To realize this ambiguity with genuine Frobenius action on the two carriers, use cyclic rotation on subset labels. Every label orbit has length d dividing m. Realize it by the d conjugate Vandermonde columns over the degree-d subfield of F_(q^m), as in the [pair-rank family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47750175404dbfd9081c0f869a72c61f18d950ca/notes/equidistant-frobenius-pair-ranks-sharp-price-ambiguity.md). For m≥3 the nontrivial parity trade with one of each label gives both charts exact orbit length m: the singleton or pair labels detect every nonidentity rotation.

## What that last unknown costs

An axis of multiplicity j contributes min(j,m−j)/m to the nearest-fixed rank cost. A coordinate majority attains this. It is also optimal among all subspaces: in a fixed coordinate order, the pivots of W∩X_i belong both to the pivots of W and the support of X_i. Thus replacing an arbitrary trial by its pivot set does not increase the summed distance. Membership multiplicity is invariant under rotation, so the majority coordinate span is a genuine descended choice.

Set f(j)=min(j,m−j). The signed repair-cost change under one even-minus-odd trade is
$
\frac1m\sum_{j=0}^m(-1)^j\binom mj f(j).
$
Taking two discrete differences of f and shifting the binomial coefficient down by two evaluates it. For m=2k there is just the single second difference −2 at j=k−1. For odd m the two equal central contributions have opposite signs and cancel. Therefore:

* **Even m=2k:** the absolute price gap is exactly |a|·C_(k−1), where C_j=binom(2j,j)/(j+1) is the Catalan number. The minimal witness dimensions at degrees 4,6,8 are 8,32,128, and their gaps are 1,2,5. This proves both exactness and minimum ambient size *within coordinate-split equal-proper-rank carriers*.
* **Odd m:** all the proper ranks and ambient dimension already determine the price in this coordinate model, even though they can fail to determine the optimizer or its rank.

For the same parity trade, the greatest rank-quantile chart at threshold λ, 0<λ≤1, changes rank by the signed binomial tail
$
\sum_{j\ge t}(-1)^j\binom mj=(-1)^t\binom{m-1}{t-1},qquad t=\lceil m\lambda\rceil .
$
Multiply by the signed multiplicity of the even-minus-odd trade. To check that thresholding really gives the greatest optimizer, put all below-threshold coordinate positions first in the pivot order: any subspace extending outside the coordinate threshold span then has a below-threshold pivot and strictly worsens the objective.

## Interfaces, not equivalences

The exact-read dictionary is a Boolean cube of memberships, an (m−1)-way marginal ledger, and a hidden top interaction. The median price tests the overlap of this interaction with a piecewise-linear occupancy function. This is the same basic reason that retaining a finite local stencil need not retain an ordered phase or a missing joint witness. It is not a claim that arbitrary, noncoordinate Frobenius orbits obey the coordinate formula. In particular, mixed lattice expressions involving *all* m charts are outside the proper-read guarantee; the [quartic cross-ratio example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a2822d77f64f79ba84b654bcb7ce940e8a2f0a/notes/quartic-complementary-frobenius-median-cross-ratio.md) shows that even full meet and join ranks need not classify all optimizing subspaces outside the coordinate carrier.
