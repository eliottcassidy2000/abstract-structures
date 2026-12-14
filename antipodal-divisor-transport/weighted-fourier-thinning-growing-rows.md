# Weighted Fourier thinning widens the uniform Erdős–Straus row bank

The [polylogarithmic bank proof](https://github.com/eliottcassidy2000/math/commit/2f48a2073beb09c54e05f509e439451d89684822) counts a fixed-angle subbank and then enforces a lower tail separately for every character. Instead, thin each occupied coordinate with its own contraction probability. The first moment now bounds the sum of absolute Fourier coefficients directly.

**Theorem.** Among primes P≤x in any fixed reduced progression with P≡1 mod4, outside a relative O((log x)^(-1/300)), every residual r≡3 mod4 with 3≤r≤(log x)^(1/12) has
```
F(P,r) = τ((PX)²)/(2φ(r)) · (1+O((log x)^(-1/100))),   X=(P+r)/4.
```
This is unconditional, density-one and uniform over those residuals; it is not a pointwise solution.

For z a complex number on the unit circle and e≥1, pair adjacent terms in the centered exponential sum and leave one term. Its normalized absolute value is at most
```
(e|1+z|+1)/(2e+1) ≤ (|1+z|+1)/3 = η(z).
```
Set w(z)=1−η(z). Over the reduced classes of a nontrivial character, the average of |1+χ| is at most √2 by Cauchy–Schwarz, since the average of its square is 2. Hence the mean of w is at least (2−√2)/3.

Use L=log log x and the interval y<q≤Z, where y=exp((log x)^(1/20)) and Z=x^(1/(200L)). Uniformly for the indicated moduli r and characters, Siegel–Walfisz and partial summation give
```
Σ_q w(χ(q))/(q−1) ≥ ((19/20)(2−√2)/3+o(1))L > .18 L.
```
Indeed r is in a fixed power of log y, arbitrary log savings absorb the number of classes, and log log Z−log log y=(19/20+o(1))L. The primes in this window exceed the entire residual bank and avoid the fixed progression modulus for large x.

Conditionally on P, retain each prime q|X in this interval independently with probability w(χ(q)). The probability of retaining none upper-bounds the modulus of the normalized Fourier coefficient, since each occupied q contracts by at most η and all other factors by at most 1. Apply even Bonferroni at J=2⌈10L⌉, as in the linked proof, now with weights ∏w∈[0,1]. Each retained divisor subset up to size J is a distinct squarefree modulus ≤Z^J and asks for a single reduced progression. The ordinary Bombieri–Vinogradov error sum, including the fixed input modulus, gives relative O_A((log x)^(-A)); weighting cannot enlarge the sum. In the CRT model the exact zero-retention probability is bounded by exp(−.18L). The omitted exponential-series tail is O(exp(−2L)), using Σ 1/(q−1)≤(1+o(1))L. Thus E|Fourier coefficient|=O((log x)^(-.18)) uniformly.

Summing over all r and all nontrivial characters gives total expected absolute mass O((log x)^(2/12−.18))=O((log x)^(-1/75)). By Markov the total stays below (log x)^(-1/100) except on a relative O((log x)^(-1/300)). Fourier inversion at −1 then gives the displayed full-row formula simultaneously. The factor-pair swap is free and the finitely small input primes P≤(log x)^(1/12) can be discarded. The quantitative tool is the same standard [prime distribution source used in the initial bank proof](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/6385-11511_2006_Article_BF02399204.pdf); the change here is phase-weighted thinning before summing the error budget.
