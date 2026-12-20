# Locked Paley sign pairs beat one extra independent option, but not two

[Lagrange's five-way census](https://github.com/eliottcassidy2000/math/blob/02ab5f3a2249f7628973a004c126b1ac584f71fa/research/lagrange-paley-five-way-face-alias-and-minimax-radius.md) finds a higher average minimax radius for the four sign-paired choices at 599 than for five independent choices at 1163. This is an all-size phenomenon.

Let P_m denote the limiting mean of the normalized minimax TV radius for m independent fields, each with both signs present. Let I_n denote the same mean for n independent fields with one sign each. For all m≥1,
`I_(2m+1) < P_m < I_(2m+2)`.
These are abstract phase-family comparisons. They do not assert the existence of corresponding Paley fibers at all sizes.

For a fixed degree, the four-anchor sign laws lie on the same fourth Walsh line. Opposite extremes force a radius of at least half their distance, and the midpoint attains it. After scaling by √q^d and taking the odd-degree limit, this is half the range of the corresponding cosines. By joint symmetry, its expectation is the expectation of the maximum. For m sign-paired fields that maximum is the largest of m absolute cosines. Write it as cosine of the smallest of m uniform angles in [0,π/2]. For n independent fields use the smallest of n uniform angles in [0,π].

## The first inequality: equal survival mass, with one crossing

Set x=angle/π. The deficiencies 1−I_(2m+1) and 1−P_m are respectively the integrals of π sin(πx) against (1−x)^(2m+1) on [0,1] and (1−2x)^m on [0,1/2]. Fold the first integral at 1/2. The unweighted difference is zero:
```
D(x)=(1−x)^(2m+1)+x^(2m+1)−(1−2x)^m,
∫_[0,1/2] D(x) dx=0.
```
Moreover D goes from negative to positive exactly once in the open interval. Put y=1−2x and divide the first two terms by y^m. Their sum is
`2^(−2m) Σ_{k=0}^m binom(2m+1,2k) y^(2k−m)`.
It is strictly convex in log y, equals one at y=1, has derivative 1/2 there, and tends to infinity as y decreases to zero. Hence it crosses one exactly once besides the endpoint, with the stated orientation. Since sin(πx) strictly increases on [0,1/2], the weighted integral is positive. Thus I_(2m+1)<P_m.

## The second inequality: two elementary cosine bounds

For the minimum U of r independent uniform [0,1] variables, E U^j=j!/[(r+1)⋯(r+j)]. Use u²/2−u⁴/24 ≤ 1−cos u ≤ u²/2. Then
```
1−P_m ≥ π²/[4(m+1)(m+2)] − π⁴/[16(m+1)(m+2)(m+3)(m+4)],
1−I_(2m+2) ≤ π²/[(2m+3)(2m+4)].
```
The difference between the first quadratic term and the second upper bound is π²/[(2m+2)(2m+3)(2m+4)]. The quartic correction is at most π²/16 times this difference, since (m+3)(m+4)≥4(2m+3) for m≥1. This proves the strict inequality.

For the witnessed m=2 case, P₂=8/π²≈0.81057, while I₅≈0.79451 and I₆≈0.84171. This is a local observation model, not rational rank.
