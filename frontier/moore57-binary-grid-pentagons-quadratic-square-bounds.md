# Tighter conditional pentagon bounds for the binary-independent Moore grid

Let H be the untouched graph of order 1539 and degree 28 in the [binary independent equality carrier](https://github.com/eliottcassidy2000/math/commit/9c2e9da2db8203882994e9a49751e4f4313d76c2). The [spectral transfer](https://github.com/eliottcassidy2000/math/commit/e6bd36f8cdd13c1587c4e89416d7e660e778207f) gives nonprincipal eigenvalues in [−8,7], with at least 76 copies of 7. H has girth at least five. Then its number C_5 of undirected pentagons satisfies

    1,298,147 ≤ C_5 ≤ 1,726,460.

This tightens both ends of the earlier interval 1,102,475 … 2,056,168 using only the same transfer and the first four moments.

## Certificates

Remove the principal eigenvalue 28 and 76 copies of 7. Write M_j for the remaining eigenvalue power sums. The girth identities tr A=tr A³=0, tr A²=1539·28, tr A⁴=1539·28·55 give

    (M_0,M_1,M_2,M_3,M_4)=(1462,−560,38584,−48020,1572928),
    M_5=10 C_5−28^5−76·7^5.

Sum either of the following polynomials over the retained eigenvalues. Both are pointwise nonnegative on [−8,7]:

    (x+8)(x²−(5/2)x−63/4)²,
    (7−x)(x²+(135/31)x−382/31)².

Substitution gives respectively C_5≥2596293/2 and C_5≤53520264/31; round inward because the count is integral. For reproducibility the two quadratics are obtained by orthogonally subtracting the constant and linear terms from x² under the weighted spectral measures with weights x+8 and 7−x. Explicitly, for t_j=Σ w(x)x^j, solve [t₀ t₁;t₁ t₂](c,b)ᵀ=−(t₂,t₃)ᵀ. This maximizes the bound within each of the two endpoint-times-monic-square forms.

Only 76 copies of 7 were removed. Additional copies improve the lower bound (the first polynomial is positive at 7), and copies of −8 improve the upper bound (the second is positive there). The argument concerns the third, binary-independent equality carrier, not the double-Hoffman–Singleton positive equality grid or the projective-plane negative equality case. It does not settle whether any of these occur in degree 57.
