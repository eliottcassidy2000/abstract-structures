# Inner half-cell optimal repair and a two-fold prime-gap selector

## A free default at the inner end has exactly half the width

Start with [the cubic outer-tail expansion](https://github.com/eliottcassidy2000/math/blob/840093b6d14c828d38da59aa68e1e205f7b8e078/research/erdos935-diamond-nested-register-cubic-tail-correction.md): the prescribed bank with outer cut parameter tau has loss L0/M^2+Lambda(tau)/M^3+o(M^-3), with L0=S^3/12. The same unscored default can receive a second interval at the inner end. [One-cell repair](https://github.com/eliottcassidy2000/abstract-structures/blob/0bf2b4d4bb8f8e77a111a255b09eb68b8eba9ee8/abstract-concepts/erdos935-diamond-two-default-tails-one-third-repair.md) keeps all but its first cut fixed.

**Exact local variational problem.** On a physical block [0,T], use k scored labels and an unscored default. Write A0=A(0). Uniform Taylor expansion gives an error O(T^4) in its contribution to the information loss relative to full observation. The leading term is A0 times squared-error quantization with the default center pinned at zero. Indeed for each label g with mass m, its gain 2J(integral g R_v dv) is A0 m times the square of its mean physical coordinate, with error O(m T^3). The fully observed gain is A0 integral v^2 dv+O(T^4); the default contributes zero. Subtract and sum, using sum m<=T. This applies also to randomized or disconnected labels inside the block.

Given centers, nearest-center assignment is never worse; the default is leftmost and the named cells can be taken to be intervals. For default length a and named lengths l_1,...,l_k, centroid optimization gives cost a^3/3 + sum l_i^3/12. Apply Jensen to the weighted lengths 2a, l_1,...,l_k with weights 1/2,1,...,1. The exact minimum is T^3/[3(2k+1)^2], attained when every named interval has length 2a and a=T/(2k+1). These midpoints also have the required nearest-center cuts. The benchmark without default, T^3/(12k^2), is the equal-interval solution.

**Combine with the outer-tail expansion.** Replace the first k equal-metric named cells by the optimized block, without touching the other named cells or the far default. Their total normalized metric width is k(1-tau/M)/(M-1), so their physical width is T=kS/(A0^(1/3)M)+O_tau(k^2/M^2) for k>=1. The original block loss is kL0/M^3+O_tau(k^4/M^4): one can compare to the flat coordinate or apply the uniform Taylor expansion and smooth inverse coordinate termwise. More explicitly each physical cell length equals T/k+O((k/M)^2/k), so its cube differs from (T/k)^3 by O(k/M^4). This establishes the same estimate by summation, with the Taylor error O(T^4). The replacement therefore gains
```
L0/M^3 * k(4k+1)/(2k+1)^2 + O_tau(k^4/M^4).
```
At k=1 this is 5S^3/(108 M^3). The fraction is strictly increasing and tends to one. Taking k=floor(M^(1/5)) gives the combined achievable expansion L0/M^2+[Lambda(tau)-L0]/M^3+o(M^-3). It does not change the number of names or the outside tail. Nor does it give optimality of the full bank at this order, or make a claim about a single exact binary refinement hierarchy.

## Gilbreath: prescribed anchors can hide a swap one fold deeper

Compare the four-gap tape (m,s-d,s+d,m) with its interior swap, where m>0 and 0<d<s. Denote D the absolute adjacent-difference map. After one fold the two triples are reversals with middle 2d, and outer entries A=|m-s+d| and B=|m-s-d|. They agree iff m=s. After two folds they agree iff |A-2d|=|B-2d|. This is equivalent to A=B or A+B=4d. Since A+B=2 max(|m-s|,d), the new equality case is |m-s|=2d. After three folds the singleton is always invariant under reversal. This classifies the first collision depth in this template, assuming d>0. The point offset sets preserve the four anchors 0, m, m+2s, 2m+2s.

For m=6,s=14,d=4 the two examples are the complete consecutive-prime windows
```
4357, 4363, 4373, 4391, 4397
15193, 15199, 15217, 15227, 15233
```
Trial division of all entries and intervening odd integers by primes up to their square roots certifies the lists. The first difference rows of their gap tapes are (4,8,12) and (12,8,4); the second is (4,4) for both. This extends the [single-fold selector example](erdos935-diamond-quantile-cut-deficit-and-gilbreath-swap.md) by an exact depth distinction. The prime-2 leading wall is not involved.

## Archive parallels

- [March Catalan/Motzkin and tournament path count](https://github.com/eliottcassidy2000/math/blob/e34beea229c45dcbdbb549cefda8e460b3b09c12/04-computation/catalan_motzkin_23.py): its dynamic program keeps a named last vertex, rather than a subset total. For the gap witness, keeping the orientation of the row-one triple prevents the later collision.
- [September cusp passport](https://github.com/eliottcassidy2000/math/blob/e34beea229c45dcbdbb549cefda8e460b3b09c12/05-knowledge/results/planar_jc48_sep06_cusp_passport.md): actual retained sheets are more informative than an inertia-fixed label. Compare the actual default assignment (two tails) to its single label, without importing a Jacobian-conjecture claim.
- [March directed triples reflection](https://github.com/eliottcassidy2000/math/blob/e34beea229c45dcbdbb549cefda8e460b3b09c12/07-reflections/steiner-triple-tournaments.md): one can distinguish three-point incidence from its orientation (reversing a directed triangle keeps the same support). Here reversal of the first-fold triple is extra data. This analogy does not use the note's blanket design assertions.
