# The largest N sieve Fourier coefficients have logarithmic mass

[Heraclitus's denominator tail](https://github.com/eliottcassidy2000/math/blob/c5b6451def362c175398d01e682af7afd9c3f848/research/heraclitus-five-phase-spectral-denominator-tail.md) chooses frequencies by the entire reduced denominator and measures squared error. In a different optimization, choose an arbitrary bank of N individual characters and maximize its total captured Fourier mass. Write a_j^↓ for the coefficients of the mean-one CRT forecast in decreasing order, including the constant character. Then
```
Σ_(j≤N) a_j^↓ ∼ (L(1,χ_4) E_Q / 2) log N     (quadratic digit test)
Σ_(j≤N) a_j^↓ ∼ (E_T / 8) (log N)^2          (parallel twins).
```
In particular neither forecast has absolutely summable coefficients. This is a separate statement from the sharp squared-error denominator tail; it does not assert the optimal N-character squared-error asymptotic.

For the quadratic case let b_p= p/(p−2) on the available split primes and 1 otherwise; put E_Q=product_p b_p(1−1/p)(1−χ_4(p)/p). For parallel twins define b_p the same way on the available primes instead, with E_T=product_p b_p(1−1/p)^2. The products converge, are positive, and include the effects of removing any fixed finite set of primes.

## Coefficient mass at magnitude thresholds

At an available prime the nontrivial coefficients are (2+2 cos(2πk d_p/p))/(p−2)^2, k=1,...,p−1. Multiplication by d_p permutes the indices. For real s>1 near 1, summing the s-th powers over k gives
```
p^(1−2s) I(s) + O(p^(−2s)),  I(s)=∫_0^1 (2+2cos(2πt))^s dt,  I(1)=2.
```
The mesh error is uniform since the integrands have bounded variation uniformly, and the denominator correction has the indicated order. Unique CRT support gives the corresponding Euler product F(s)=Σ_j (a_j)^s. The quadratic model factors as
```
F(s)=ζ(2s−1)^(I(s)/2) L(2s−1,χ_4)^(I(s)/2) E(s),
```
and the twin model as ζ(2s−1)^I(s) E(s). The linear prime terms cancel in the respective remainder, uniformly for real s near 1 with summable error O(p^−2), so E(s) tends to E_Q or E_T. At s=1 the local full mass is 1+2/(p−2), since the nontrivial numerators sum to 2p−4. As I(s)=2+O(s−1), the variable exponent changes the leading constant by a factor tending to 1. Consequently F(1+h)~A h^(−κ), where (A,κ)=(L(1,χ_4)E_Q/2,1) or (E_T/4,2).

For completeness, write M(u)=Σ_(a_j≥exp(−u)) a_j. Its Laplace-Stieltjes transform is F(1+h); hence M(u)~A u^κ/Γ(1+κ). One short proof of this Tauberian step is to put x=−log a_j/u and place mass u^(−κ) a_j e^(−x) at y=e^(−x) in [0,1]. Its moments at integer powers y^m converge to A/(m+1)^κ, the moments of the image of A e^(−x)x^(κ−1) dx/Γ(κ). Polynomial approximation gives weak convergence of these finite measures; integrate 1/y on [e^(−1),1], whose endpoints have no limiting atoms, to get the displayed asymptotic. The prime number theorem in the split class is not needed for this threshold step.

## From magnitude to bank size

The number of coefficients at least exp(−u) is at most e^u M(u). Conversely, at least a fixed fraction of the local characters at any available prime have numerator at least 2; primes up to exp(u/2) thus supply ≫ e^u/u characters individually above the threshold, by the prime number theorem in the relevant class. For fixed η>0, the magnitude threshold u=(1−η)log N consequently includes fewer than N coefficients, whereas u=(1+η)log N includes more than N. Squeeze the mass of the best N-character bank between the two corresponding values of M(u), then let η decrease to zero. No sieve forecast coefficient here is used as a proxy for observed prime-pair error.
