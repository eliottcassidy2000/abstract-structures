# No two affine axes can persist after a unit singleton shift

This is the real analogue, for the **moved** singleton, of [Hadamard's 5-adic no-affine theorem for the pinned singleton](https://github.com/eliottcassidy2000/math/blob/aed63613885b111f7f3f5e61c6a727fbdaa311b8/research/hadamard-pollock-pinned-affine-five-adic-obstruction.md). It closes the immediate affine-intercept workaround suggested by the [growing-denominator obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/9d21dc93df3c5045e2a48b9f0f4311b619f79d46/abstract-concepts/pollock-moving-anchors-force-growing-fcc-denominators.md), provided two axes are frozen, not just one.

Keep five shifted indices totaling 5m, with singleton m+d, d=±1. Put a=4m−d and let x₁,x₂,x₃ be twice the three FCC coordinates. The exact cube equation and its congruence are

    a Σxᵢ² + 2x₁x₂x₃ = (a³+3da²+23a−39d)/12,
    24x₁x₂x₃ ≡ −39d mod a.

By the [positive-shell theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/d4e0bc3929efd3b70cbd562de11bc41bebd1f9ab/abstract-concepts/pollock-fcc-normalized-shell-unit-repair-and-octahedral.md), any positive packet at m≥5 has |xᵢ|≤a/3.

## No all-affine positive family, even with real coefficients

Suppose xᵢ=uᵢ a+vᵢ solves the equation for infinitely many unbounded positive roots with positive indices. Put S=Σuᵢ², so S≤1/3 by the preceding bound. The cubic coefficient gives 1/12=S+2u₁u₂u₃≥S−2(S/3)^(3/2). This lower function is increasing on [0,1/3] and at 1/9 exceeds 1/12, hence S<1/9.

The constant coefficient gives v₁v₂v₃=−13d/8, so by AM-GM Σvᵢ²≥3(13/8)^(2/3)>4. The linear coefficient is

    23/12 = Σvᵢ² + 2(u₁v₂v₃+u₂v₁v₃+u₃v₁v₂).

The symmetric matrix of the off-diagonal quadratic form has Frobenius norm √(2S)<√2/3<1/2, which bounds its operator norm. Thus the right side exceeds (1/2)Σvᵢ²>2, a contradiction. This is a real positivity obstruction, independent of congruences.

## Two fixed rational affine axes force the third into finitely many affine branches

Suppose x₁=(u a+v)/q and x₂=(w a+t)/r for fixed integers and positive denominators q,r. If v=0 or t=0 the growing-denominator theorem already bounds a. Otherwise multiply the exact congruence by qr to get

    24vt x₃ ≡ −39d qr mod a.

Hence x₃=(ja−39d qr)/(24vt), with integer j. Since |x₃|≤a/3, every such j satisfies |j|≤8|vt|+39qr for a≥1, a finite bank independent of the root. If infinitely many roots worked, one j would give an all-affine positive family, already ruled out. Consequently any fixed finite bank of rational affine laws on two axes reaches only finitely many exact unit-shift roots. One affine axis with nonzero intercept or a genuinely nonlinear move remains possible. No conclusion about unrestricted five-term sums is asserted.

The same conclusion holds for two rational functions with rational coefficients, by [Hadamard's integral-specialization argument](https://github.com/eliottcassidy2000/math/blob/48f91d9a114611839b7529d37f95fe8ab4888017/research/hadamard-pollock-no-rational-integral-pinned-section.md). Write each function as a polynomial with denominator D plus a proper rational remainder. A nonzero remainder is eventually strictly between 0 and 1/D in absolute value, so at integer inputs the sum cannot be integral; a nonzero proper remainder can have only finitely many zeros. If both functions are polynomials, the inner box forces degree ≤1 along any unbounded sequence. This reduces to the two-axis theorem. Thus the obstruction allows a genuinely irrational algebraic coordinate, not merely a more complicated rational formula on the same two axes.
