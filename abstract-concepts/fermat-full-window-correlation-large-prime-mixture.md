# The full-window correlation law has two atoms and a uniform component

Take the full split into p−1 consecutive local square-test windows at an odd prime p≡1 mod 8, first taking the fixed-p Brownian limit. Choose a nonzero lag D uniformly in {1,…,p−2}. As p tends to infinity along these primes, the law of pρ(D) tends to
```
(1/4) δ_(−3) + (1/4) δ_1 + (1/2) Uniform[−3,1].
```
In particular, the fraction of positive off-diagonal correlations tends to **3/8**, with count 3p/8+O(sqrt(p) log p). This does not take p to infinity simultaneously with the length cutoff K of the Brownian approximation.

## Two signs and a continuous position

By the [exact lag formula](https://github.com/eliottcassidy2000/abstract-structures/blob/564bc28990595319b8f069c7df312839a6ab2be4/abstract-concepts/fermat-local-full-window-correlation-two-character-rule.md), with x=d/p and σ=χ(d), τ=χ(d+1), we have uniformly over nonzero lags
```
pρ(d) = −1−2[(1−x)σ+xτ]+O(1/p).
```
Indeed the one-window variance rate A(1)=1/8+O(1/p): its two remainders are 1 and 2, the second with probability 1/(p−1). The (++), (−−) sign types therefore give the two atoms. The mixed types each trace the interval [−3,1] at constant slope.

The sign pair becomes independent of x and uniform on its four possibilities. More precisely, on any interval I of lags in [1,p−2], each pair type has count |I|/4+O(sqrt(p) log p), uniformly over I. Expanding the two sign indicators, the linear terms are standard completed Gauss sums. For the product term, let e_p be the additive character. For every a≠0 one has exactly
```
Σ_d χ(d(d+1)) e_p(ad)
  = e_p(−a/2) Σ_(u≠0) e_p((a/4)(u+u^−1)).
```
Count the points y²=d(d+1), set z=2d+1 and w=2y, and parametrize z²−w²=1 by u=z+w. The correction from the constant 1 in 1+χ vanishes at nonzero a. This is a Kloosterman sum, bounded by 2sqrt(p) by [Weil's exponential-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/). Its zero-frequency term is −1. Completing the interval costs O(log p) by the geometric-series bound for its Fourier coefficients. This proves the joint sign/position limit and the stated mixture, including the atom weights.

## Direct positive count

Writing p=8k+1, the sign rule yields two classes: both nonsquares anywhere, and a (−,+) transition in the first 2k−2 lags or its reversal at the far end. Exactly (p−1)/4 pairs are both nonsquares over [1,p−2], by the three complete sums −1, −1, −1 in the indicator expansion. If M=2k−2, the exact count is
```
(p−1)/4 + [M + χ(M+1) − 1 − Σ_(d=1)^M χ(d(d+1))]/2.
```
The interval estimate gives 3p/8+O(sqrt(p) log p). In the limit the same 3/8 comes from 1/4 mass at +1 and 1/8 from the continuous positive tail. The cancellation of total covariance is consistent with the mixture mean −1: each normalized row has unit diagonal and zero total sum.

This is a two-limit local Haar statement, not a count of actual Fermat-prime windows and not a proof of Fermat primality.
