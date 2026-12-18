# Two moving Witt packets have an exact geometric matching-precision test

[Hardy's one-moving-packet law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0428494dbf0f89605530dcb2fab504c3f9118e89/sources/hardy-witt-collision-first-visible-jet-finite-field.md) measures the first visible displacement of a fixed central collision. Here both packets can move. The result is a useful nonarchimedean root-matching criterion for the [unordered read](https://github.com/eliottcassidy2000/abstract-structures/blob/97dda723054e0bc6a9d8a2d95e930812b2aced25/abstract-concepts/witt-symmetric-reads-labelled-base-cover-and-collision.md). It counts a matching up to a permutation, not a labelled matching or descent to a specified residue field.

Work in an algebraically closed valued extension of a discretely valued field (normalize v(t)=1). Fix a reference monic polynomial P with integral roots u_1,...,u_n, counting multiplicities. Let h>0 be a radius in valuation units. For each radius-h closed ball containing a reference root choose its center a to be one such root. Define the ball budget
```
W(a,h)=sum_i min(h,v(a−u_i)).
```
It depends only on the ball. For every monic degree-n polynomial Q with corresponding coefficients agreeing to valuation ≥N with P, a bijection between their root multisets with matched distances of valuation ≥h is guaranteed **if and only if**
```
N >= max_over_reference_balls W(a,h).
```
This exact worst-case statement allows geometric roots for Q and, for the converse, a coefficient perturbation of valuation exactly N. For integer N the latter can be a uniformizer power, even if the ball center lies in an extension. For rational h one can choose an element of valuation h in the geometric field.

## Proof

Substitute z=a+π_h Z with v(π_h)=h. Scale P by an element of valuation W(a,h). The resulting polynomial has integral coefficients and a nonzero reduction of degree k, with k the number of reference roots in the ball. Indeed a root factor outside the ball reduces to a nonzero constant after dividing out its valuation, and a factor inside reduces to a nonzero linear polynomial. This is the elementary product version of the [Gauss-norm/Newton-polygon argument](https://www.cambridge.org/core/books/abs/padic-differential-equations/newton-polygons/11C99A0CA10D9662377565CCA1BC7EB5).

The coefficient at Z^j of the substituted error Q−P has valuation at least N+jh, since a is integral. If N≥W(a,h), every positive-degree error term vanishes after scaling and reduction. The constant term may change at equality but the highest nonzero coefficient cannot (k≥1). The degree remains k, and the factor argument now counts exactly k roots of Q in the ball. These disjoint balls account for all n roots, so choose a matching within each. Conversely if N<W(a,h) in one reference ball, take Q=P+t^N. There the normalized error of valuation N reduces to a nonzero constant while P reduces to zero at that lower scaling; the ball has no Q root. Monic integral Q has integral geometric roots, so it is an allowed perturbation. This shows both sharpness and why the nonstrict inequality really suffices.

## Consequences for the overlap register

* Without any separation info the worst budget is nh, attained at a full collision. With integral root valuations this gives the usual ceiling of N/n as a uniform matching precision: apply the geometric bound at N/n and then use integrality. It does not promise that a field containing the original roots contains the perturbed roots.
* If an h-ball contains s roots, only these are charged the full h; every other root is charged just its depth of common ancestry with the ball. For example two pairs with four roots, the pairs separated at valuation one and internally coincident, need 2h+2 coefficient digits at h>1, not 4h. At h=5 this is 12 digits instead of 20.
* Equivalently W is the accumulated population along one branch of the collision tree: W(a,h)=∫_0^h #{i:v(a−u_i)≥t}dt. A packet with a detailed collision tree can choose a separate local stopping radius without carrying an unnecessarily deep common precision. The proof transports multiplicity across each disjoint chosen ball, not an independently chosen pointwise nearest neighbor.

The archive dictionary is literal here: [Collatz first-hit marks](https://github.com/eliottcassidy2000/abstract-structures/blob/b6a869318d321d37f3552c77ab9fe62b860a1f32/abstract-concepts/collatz-pell-local-square-density-and-crt-thinning.md) teach that congruence classes contain exact local state without asserting a global integer witness; the [Mac Lane/Neményi overlap problem](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-mac-lane-global-pressure-monodromy.md) separates a multiplicity-preserving matching from coherent choice of one; and the [Gilbreath terminal skyline](https://github.com/eliottcassidy2000/abstract-structures/blob/58adb9b78ab1ce8547322527645b1fb56875bc86/abstract-concepts/gilbreath-all-terminal-caps-last-hole-exact-skyline.md) motivates retaining the breakpoints of the accumulated budget instead of a full matrix. The sharp converse is geometric; root splitting constraints of a specific field can improve this budget, as Hardy's fixed-center examples already show.
