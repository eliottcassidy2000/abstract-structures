# The sharp upper octavic quotient offset on rational addresses is a quintic maximum

Keep the [same projective tuple and reciprocal quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/2880a33703307d6554f55efd040e3fcc686754be/abstract-concepts/octavic-reciprocal-quotient-sharp-unattained-lower-height-offset.md), with W rational and nonzero and β=W+2/W. There is a sharp strict upper bound
```
h(P)−h(β) < log C,     C ≈ 4.777969884846729,
```
where t* is the unique real root on (√2,∞) of `t^5+3t^4−5t²−4t−4=0` and `C=2t*/(t*^4−4)`. Rational W tending to −t* approach the bound. This is a rational-W refinement of the unrestricted quotient chart, not an address bound and not a Lean verification.

## Reduction to one ordinary real variable

All finite local ratios from the [companion ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md) are one when W is rational: at 2 the valuations of W and 2/W are distinct integers summing to 1, so |β|₂≥1. Put t=max(|W|,|2/W|)≥√2 and b=t+2/t. The two quadratic factors of the companion have products t² and 4/t² and common sum S=2β−8. At fixed t the larger local norm is achieved for W negative, since |S| is then strictly greater than for W positive, and for fixed positive product the maximal root modulus is nondecreasing in |S| (strict once |S| exceeds twice the product's square root). On that negative branch |S|=2b+8 exceeds 2t, so the smaller product 4/t² gives the larger root modulus. The exact archimedean ratio there is
```
F(t) = A(t)+sqrt(A(t)^2−D(t)),
A(t)=1+4/(t+2/t),     D(t)=4/(t²+2)².
```

## Certifying the unique maximum

Differentiate `F²−2AF+D=0`. For t>√2, F' has the sign of `2t−F(t)(t⁴−4)`. The function K(t)=2t/(t⁴−4) decreases strictly from infinity to zero. At any point of equality F=K, the derivative F' is zero but K' is negative, so F−K crosses only upward. There is a crossing (F is bounded away from zero), and it is unique. Substituting K into the quadratic gives the displayed quintic after multiplying by the nonzero denominator.

For clarity, any quintic root on (√2,∞) either gives the upper root F=K or the lower root K=D/F. The latter is impossible: K/D=t(t²+2)/(2(t²−2))>t/2, and in fact K/D>1 for all t≥√2. For t≥2 this follows from t/2≥1; for √2<t<2 the factor (t²+2)/(t²−2)>3. Thus K>D≥D/F. This also shows the quintic has no other root on the stated interval. Since the maximum lies in (√2,2) and the monic quintic's rational roots must be integer, t* is irrational. The two address candidates −t* and −2/t* are both irrational. Density of negative rationals gives sharpness, not attainment. The logarithmic decimal is approximately 1.564015746005297; the defining equation, not the decimal, specifies the constant.
