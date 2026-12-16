# Project 04: the algebraic predicate and full field generation measure different levels

In the pinned [Lean comparison, M28560](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M28560.lean#L97-L137), put F_m = k(W_m/W_m) on the support S of the section spaces. The equivalence in the middle of the proof tests that K is algebraic over F_m, not that F_m=K. In the final branch, a separate common multiplier for actual field generators certifies equality at some M. Both predicates share the eventual gcd rail described in [the marked Project 04 crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3dfc7f83e362c310e29cfc65d7e3270e456b0ffc/sources/project04-graded-comparison-and-eventual-level-period.md); this does not identify their onsets or costs.

## Arbitrary separation, even when the support has no holes

Fix H≥2 and K=k(x). For m≥0 let W_m have the monomial exponents
```
{0,2,...,2m}  union  {1,3,...,2(m−H)+1},
```
where the second set is empty for m<H. Even+even and odd+odd stay even within 2(m+n); even+odd stays within the permitted odd bound 2(m+n−H)+1. Thus W_m W_n⊂W_(m+n). All levels have a nonzero section. For 1≤m<H the ratios generate k(x²), a proper subfield of K, yet K is algebraic over it. For m≥H, the monomial x occurs with denominator 1, so the ratios generate K. The support bank {1} already closes the entire residue clock and the algebraic predicate holds at every positive level; full field generation still starts at an arbitrary H. In characteristic zero the degree-two extension even has one clear lost symmetry x↦−x.

## In fact every propagation-compatible full-generation set occurs abstractly

Let S be any additive submonoid of the nonnegative integers. Let J be a nonempty proper ideal of S, meaning J+S⊂J and 0 not in J. For each m∈S define h(m) as the largest number of J-summands in a representation m=j_1+⋯+j_r+s with s∈S. This is finite because every j_i>0; zero summands are allowed. The function h is superadditive by concatenating representations, and h(m)>0 exactly on J. Set W_m=span_k(1,x,…,x^h(m)) on S and zero elsewhere. The product property holds and full-generation levels are exactly J. The multiplication-only inference cannot force more good degrees than ideal closure. If one known good degree is M, J=M+S shows the elementary conductor bound is attained in this generality, measured on the gcd rail of S.

These are test families for what additive transport and ratio-field data can prove, not examples claimed to arise from the Lean valuation definition. A genuinely better uniform bound on full field generation needs a degree estimate for hearing the missing algebraic extension, or an extra property of the valuation spaces that forbids this lag. This is analogous to a perfect single residue wheel that does not recover a translated third seam; it is not a transfer between conjectures.

## Source sequel: the valuation structure rules out arbitrary lag

The [pinned conductor derivation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59e8924b75d4e88e28bd13b51243f8694f6cecce/sources/project04-period-one-and-exact-polynomial-conductor.md) follows the input to M10301 and transports it across the two marked base changes: one algebraic witness at degree m gives F_w=K for all w≥(n+1)m²+(n+3)m+1, in the same qualifying-field setting. In particular the actual rail has period one. The independent [pluricanonical crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4699fa2d2e60db2248b17452243694008639f610/sources/project04-pluricanonical-pole-divisor-exact-model.md) identifies the characteristic-zero section test as H⁰(X,mK_X−cB_y) with the pole mark retained. On a genus-two hyperelliptic curve the algebraic predicate first holds at 1, but full generation starts at 3. Thus the difference between the two predicates occurs in the actual geometry; the *arbitrarily large* fixed-onset lag above is only an obstruction for the abstract multiplication law.
