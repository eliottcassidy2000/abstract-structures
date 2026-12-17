# Pell separation gives a near-full-level random Chowla benchmark

The [two-short-factor criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/d8b4c9a6205147b32d07a945d1a483298a3fe554/research/twin-chowla-criterion-balanced-named-root-factors.md) and the [single-log root-summed criterion](https://github.com/eliottcassidy2000/math/blob/af1935a7a8427da12ba0196a4ded5bfb84a13006/research/hardy-littlewood-marked-chowla-single-log-budget.md) target fixed Liouville. This note proves a benchmark for random completely multiplicative signs, **not** either Liouville criterion. It repurposes the archived [Ferrers staircase–Pell squareclass dictionary](https://github.com/eliottcassidy2000/math/blob/b3c0c86fda36deb1d574fafc4e3c4f1091afd2cd/05-knowledge/results/staircase_gapped_square_pell_core_exact_dictionary_20261212.md). For broader random Chowla and its Pell step, see [Chinis–Shala](https://arxiv.org/abs/2409.05952); the calculation here concerns the particular moving bank of named roots.

## Sharp 13-fold spacing and pairwise orthogonality

Give each prime an independent fair sign and extend to a completely multiplicative function f. For each positive odd n set Y_n=f(n)f(n+2). Its mean is zero since n(n+2) lies strictly between n² and (n+1)². E[Y_n Y_m] can be nonzero only if n(n+2), m(m+2) have the same squarefree part D. Writing x=n+1 gives x²−Dy²=1, with x even and y,D both odd. If x'>x are two such solutions, their quotient in Z[√D] is a+b√D with a,b positive, a odd, b even, and a²−Db²=1. Positivity of b follows from monotonicity of y/x. The values a=3,5 are impossible because v₂(a²−1)=3 whereas v₂(Db²) is even. Thus a≥7 and
`x'/x = a + √(a²−1)√(1−x⁻²) ≥ 13.`
Equality holds at n=1, m=25, since (2+√3)(7+4√3)=26+15√3. Along the corresponding Pell ray the limiting ratio is 7+4√3. Every dyadic interval of n therefore has exact zero off-diagonal covariance. Pairwise orthogonal is not the same as mutually independent. After fixing any s prime signs, each projected squareclass contains at most 2^s of the original classes, so every within-epoch second moment for weighted sums costs at most the factor 2^s; finite calibration does not invalidate the bounds.

## The actual moving-root bank

Let M(q,r) be the maximal absolute prefix sum of Y_n over odd X<n≤2X with n≡r mod q. For each progression the dyadic decomposition of a prefix uses at most 1+ceil(log₂ M) blocks, where M counts its sites. At each dyadic length the sum of the second moments of the disjoint block sums is M. Cauchy–Schwarz therefore gives
`||M(q,r)||₂ ≪ √M log(2M).`
This is the elementary orthogonal maximal inequality; no independence of sites was invoked. For q odd there are 2^ω(q) polynomial roots, since at a prime power exactly one of n and n+2 can be divisible by the prime. Summing their norms (Minkowski), using 2^ω(q)≤τ(q) and ∑_{q≤T}τ(q)≤T(1+log T), gives for 1≤Q≤X
`|| Σ_{q≤Q,odd} Σ_{r:r(r+2)=0 mod q} M(q,r) ||₂
  ≪ √(XQ) log(2Q) log(2X/Q).`
For the last step split q into dyadic blocks below Q. On the j-th such block the norm sum carries a factor 2^(−j/2) and at most an extra O(j) from the progression-length logarithm.

For Q=X^θ, θ<1, Chebyshev and Borel–Cantelli give almost surely a bound O(X^((1+θ)/2+ε)) for each ε>0. More strongly, for Q=X/log^B X with B>7 there is some σ>0 for which the sum is almost surely O(X/log^(2+σ) X). Indeed the second-moment norm is O(X log^(1−B/2) X loglog X); allow an additional log^(1/2+ε) factor to sum the dyadic failure probabilities, with ε small relative to B−7. These estimates hold simultaneously for all large real X: an interval (X,2X] with Y≤X<2Y splits across at most two adjacent dyadic epochs of lengths Y and 2Y, and each interval sum is at most twice a prefix maximum. In both epochs use the enlarged cutoff 2Y/log^B Y (or (2Y)^θ).

For comparison with [the signed root mean-square criterion](https://github.com/eliottcassidy2000/math/blob/ec0887abdef72058dc8e290e0e176deb8cd48d4f/research/littlewood-hardy-littlewood-from-signed-root-mean-square.md), simply sum the root values before taking the square. Orthogonality makes its expectation count the eligible sites with weight q; at Q≤X the whole expectation is O(XQ log(2Q)). The same statement applies to deterministic named-root restrictions (just delete terms).

This verifies the scale in the multiplicative-sign model even with all roots and maximal endpoints. For Liouville every prime sign is fixed at −1: squareclass separation alone does not yield cancellation for that single configuration, and no twin-prime claim follows.
