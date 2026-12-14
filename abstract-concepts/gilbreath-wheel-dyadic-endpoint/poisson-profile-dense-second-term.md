# Second-order dense endpoint profile

For the [Poisson-weighted critical curve](https://github.com/eliottcassidy2000/abstract-structures/commit/e4b0b6fdaab6d74c745ddc2bfffb7b64bb6fad95), put I_j=∫φ(x)^j dx, where φ is the standard normal density. As λ→∞,
```
F(λ) = 1/(2π^(3/4)√λ) [1 + (I_3²−I_4 I_2)/(24 I_2³ λ) + O(λ^(-3/2))]
     = 1/(2π^(3/4)√λ) [1 + (8−6√2)/(288√π λ) + O(λ^(-3/2))].
```
In particular the leading Gaussian estimate overstates the curve for sufficiently large λ. This is the dense counterpart to the [sparse second term](https://github.com/eliottcassidy2000/math/commit/c0fdc6995e88d7f8fa3c2fbac88e82c439765218), for the limiting model curve, not for actual primes.

## Fourier proof avoiding a density expansion at the absolute-value cusp

Let W=(∫φ dΠ_λ−λ)/√(λ I₂), b₃=I₃/I₂^(3/2), b₄=I₄/I₂². Its log characteristic function is λ∫(exp(itφ/√(λI₂))−1−itφ/√(λI₂)), by the Poisson formula. Taylor expansion on |t|≤λ^(1/20), followed by exponentiation, gives
```
Re E exp(itW) = exp(−t²/2)[1 + λ⁻¹(b₄t⁴/24 − b₃²t⁶/72)] + R(t).
```
The error integrated against t⁻² on that range is O(λ^(-3/2)). Indeed the logarithm remainder is O(λ^(-3/2)|t|⁵) from ∫φ⁵<∞; the exponential quadratic and cubic discarded terms are bounded by λ^(-3/2) times a polynomial starting at degree five, times exp(−t²/4). There is no term at order λ^(-1/2) in the real part.

Between λ^(1/20) and c√λ the characteristic function is bounded by exp(−c' t²), by the inequality 1−cos v≥c''v² for |v|≤1. For t≥c√λ it is bounded by exp(−dλ): restrict the real exponent to x∈[1,2], where φ is smooth and strictly monotone with derivative bounded away from zero. The integral of 1−cos(sφ(x)) on this interval has a strictly positive infimum for s bounded away from zero. It is positive at each such finite s by continuity and strict monotonicity, and tends to the interval length as s→∞ by integration by parts under the change of variable φ(x). These estimates justify integrating the expansion on the full half-line with the t⁻² weight.

Use E|W|=(2/π)∫₀∞[1−Re E exp(itW)]dt/t². The positive half-line Gaussian integrals with factors t² and t⁴ are respectively one and three times the unweighted integral. Thus E|W|=√(2/π)[1+(b₃²−b₄)/(24λ)+O(λ^(-3/2))]. Multiplying by √(I₂/λ)/2 gives F. Finally I_j=(2π)^(-(j−1)/2)/√j; the correction is negative also directly by strict Cauchy–Schwarz I₃²<I₂I₄. The cubic phase cancels at first order under the even read, but its square enters the same coefficient as the fourth moment.
