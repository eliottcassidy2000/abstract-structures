# Exact quartet product of the charged clade depths

This extends [the cross-ratio height bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e78f8b9cccd0df6146fb6d465a6cce532a8f6eb/sources/frobenius-witt-residual-product-cross-ratio-northcott.md). For each unordered quartet Q={a,b,c,d} of distinct rational nodes, form the bracket triple
```
[ab][cd], [ac][bd], [ad][bc].
```
Take its primitive integer representative (A_Q,B_Q,C_Q), unique up to sign after ordering, and use M=∏_Q |A_Q B_Q C_Q|. The product is independent of ordering and PGL₂(Q), since both changes only permute and sign coordinates or apply a common nonzero scalar.

**Exact identity.** At every finite prime,
```
v_p(M) = ∑_K binom(|K|,2) binom(g−|K|,2) l_K.
```
Use an integral affine chart and expand each bracket valuation by the clade depths containing its pair. A clade containing zero, one, three or four quartet names contributes the same amount to all three bracket products. A clade containing exactly two contributes to the one product whose matching pairs those two names. Any two clades meeting that quartet in exactly two names pick the *same* matching: if nested, their two names coincide; if disjoint, they are complementary pairs. Thus there is no cancellation when subtracting the minimum valuation to make the triple primitive. The valuation of its product is exactly the sum of the depths of all clades cutting that quartet two against two. There are exactly binom(h,2)binom(g−h,2) such quartets for any clade with h leaves.

**Decay in an aggregate moduli measure.** Let m(h)=binom(h,2)binom(g−h,2), and let α and ω be the minimum and maximum, respectively, of γ(h)/m(h) on 2≤h≤g−2, using the pinned [graphic estimate](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md) for γ. For any ε>0 the normalized split product then satisfies
```
c_(g,ε) M^(−ω−ε) ≤ U ≤ C_(g,ε) M^(−α+ε).
```
Indeed the depth charge Σγ(h)l_K is between αv_p(M) and ωv_p(M); the polynomial factor and uniform comparison constants are absorbed within p^(εv_p(M)) as in the cross-ratio estimate. For the lower bound the polynomial is at least one and a large-prime bad-place comparison constant is at least p^(−εv_p(M)); finitely many small primes cost one fixed positive factor each. At large primes with v_p(M)=0 the split local factor equals one. For six names α=1/30 and ω=1/15. Keep the maximum-height estimate too: the aggregate estimate and the maximum measure need not furnish the same numerical bound.

This identity did not require an independence model for the quartets. A deterministic integer replay checked it on 1,080 prime/configuration pairs. The two-terminal count obtained independently in [the gluing recursion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69052f76d3fd24bd752e50308636aed789ff4e5a/sources/split-witt-clade-forest-two-state-gluing.md) and [the marked closure test](https://github.com/eliottcassidy2000/abstract-structures/blob/9e93a7cf46db37923f1fbb2b7e10179b39ac184c/abstract-concepts/witt-laminar-forest-two-terminal-recursion.md) computes the forest correction; the quartet product instead measures the total charged depth. Both concern the split model, not general cross-prime descent.

Archive lenses: [cusp passports](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/04-computation/planar_jc48_sep06_cusp_passport.py) retain the marked names; [two-sided Steiner shadows](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/research/gilbreath-crown-two-sided-shadow-capacity-steiner-equality.md) price incidence by counting each block’s witnesses; [Egyptian-fraction endpoint debt](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/07-reflections/lrc-egyptian-q-bridge-s397.md) illustrates factoring out the common contribution before examining the residual. Here these ideas become an exact quartet valuation identity.
