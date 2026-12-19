# Coexisting Zeckendorf carry cuts have a doubly exponential tail

Use [Hadamard's cut cylinders and persistent atom law](https://github.com/eliottcassidy2000/math/blob/fa75350978688db9f9d18f8745daee131a12b806/research/hadamard-zeckendorf-gap-law-two-atoms-and-prime-adjacency.md). For α=(√5−1)/2, relative layer h inserts its cut into the finest cell's binary address r iff r≡c_h mod 2^h, with c_h=floor((2^h−1)α). Give the address uniform independent bits (equivalently Haar measure on the 2-adic addresses). Write X for the number of layers inserting a cut in the same finest cell.

**Depth separation.** If layers h and h+d coexist, then d≥h−1. In particular each successive occupied h after the first must roughly double. The first two layers are incompatible (c_1=0 and c_2=1). Thus any m≥2 occupied layers require a highest layer h≥1+2^(m−1); in a finite H-layer strip at most 1+floor(log₂(H−1)) cuts meet one cell for H≥2.

**Proof.** Coexistence requires c_(h+d)−c_h to be a multiple of 2^h. Subtracting the real numbers before flooring shows that
```
||(2^d−1)α|| < 2^(−h),
```
since the floor errors differ by less than one. For q≥1 and the nearest integer b to qα, the integer quadratic norm
```
(b−qα)(b+qφ)=b²+bq−q²,    φ=(1+√5)/2,
```
is nonzero. Its second factor has magnitude ≤√5 q+1/2. For q=2^d−1 it follows that ||qα||>1/(√5·2^d). Comparing the bounds gives h<d+log₂√5, so d≥h−1. If the first occupied h is at least 2, iteration gives h_j−1≥2^(j−1). If it starts at one, incompatibility of the first two layers forces the second h to be at least 3, and the same bound applies from then on.

**Tail and finite register.** Since an individual layer has probability 2^(−h), the union bound gives
```
P(X≥m) ≤ 2^(−2^(m−1))              (m≥2).
```
It holds uniformly at every finite truncation as well. In particular the uniform count law is not an independent-events surrogate: the nested binary cylinders and quadratic norm bound prohibit a long cut stack far more strongly than adding its marginal frequencies suggests. The full set of cuts, when nonempty, is determined by its greatest occupied layer, since its cylinder fixes every earlier address bit; the largest mark can be recorded losslessly, with the given tail for how many earlier cuts must then be replayed. No claim is made that the upper bound is attained or that arbitrarily large stacks actually occur for this specific α.

The [golden norm of Ferrers ropes](https://github.com/eliottcassidy2000/math/blob/7e9504dffc817b749d905856257317df9565d737/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md) governs a different set of width marks, but supplies the same norm separation. The [sharp affine Gilbreath chamber](https://github.com/eliottcassidy2000/abstract-structures/blob/f0f535770b0def05218aa29c3a64cf98a5296b31/research/shannon-gilbreath-sharp-quarter-scale-farey-carry-chambers.md) uses rational denominators instead. And the [one-broken-adjacency prime obstruction](https://github.com/eliottcassidy2000/math/blob/5c8947d9d6538cd7cdbb3084c526d8e7ecc118d7/research/shannon-gilbreath-one-broken-adjacency-unbounded-apex.md) is an absolute-height phenomenon: the thin carry-stack law supplies no probability bound for the true anchored prime apex.
