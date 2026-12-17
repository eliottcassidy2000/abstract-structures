# Parallel radix dividers: exact gcd covariance and Möbius contrasts

Extend the [coprime radix-divider law](https://github.com/eliottcassidy2000/math/blob/c1e21bad0c2cb3961e6b90a7fe555bcd49a98502/research/heraclitus-coprime-radix-divider-exact-reward-lattice.md) by coupling every divisor a|D on one input. Fix b≥2 coprime to D, and let T be uniform on [0,D). For a|D let X_ai be centered digit i (numbered from zero) of the fractional part of T/a in base b. Writing T=r+U makes the common input U explicit: the uniform initial remainder for divisor a is r mod a.

With v=(b²−1)/12 one has exactly
```
Cov(X_ai,X_cj) = 0                         if i≠j,
Cov(X_ai,X_ci) = v gcd(a,c)²/(ac).
```
Hence the correlation of the k-digit sums on this common input is gcd(a,c)²/(ac) at every k. Divisors 3 and 9 have correlation 1/3 even though divisor 9 correlates only 1/9 with the input. Divisors 3 and 5 have correlation 1/15.

**Proof.** Set H(x)=floor(b{x})−(b−1)/2, so X_ai=H(b^i(D/a)T/D). For nonzero frequency n its Fourier coefficient is −b/(2πin) if b does not divide n, and zero otherwise. This follows from H=b B₁(x)−B₁(bx) with B₁(x)={x}−1/2. For integral slopes M,N write M=g m,N=g n with g=gcd(M,N). The matched frequencies are n t and −m t. At unequal digit indices one of m,n is divisible by b, so none pair. At equal indices both are coprime to b, so exactly the same t survive as in ||H||²=v and the product of coefficients picks up 1/(mn)=gcd(a,c)²/(ac).

**Möbius contrasts.** Put Z_a=aΣ_i X_ai and W_a=Σ_{c|a} μ(a/c) Z_c. The W_a are pairwise uncorrelated, with variance k v J₂(a). Expand gcd(a,c)²=Σ_{e|a,c} J₂(e) and apply Möbius inversion on each index. The covariance determinant for all the Z's is (kv)^τ(D) ∏_{a|D} J₂(a) because the divisor incidence matrix is unit triangular. This is decorrelation, not independence.

Exact replay: 528 pairs of digits for (b,D,k)=(2,15,4),(3,10,3),(6,35,2),(10,21,2) using the D b^k uniform midpoint cells. Every discontinuity is a cell endpoint. The replay used integer digit indices and digit products.

**Archive contrasts.** [Mondrian's two order-24 group structures](https://github.com/eliottcassidy2000/math/blob/main/research/twenty-four-structural-atlas-mondrian-affine-spectrum.md) distinguish a lift from a quotient; a divider output similarly carries a lift over its named common input. The [Gilbreath ten-unit return](https://github.com/eliottcassidy2000/abstract-structures/blob/544651da5f1b876280c41a357c575905136fe0a9/research/gilbreath-cap-five-sharp-ten-unit-infinite-return.md) adds shifted Pascal columns on a fixed carry frame; here Fourier supports at distinct digit levels are disjoint instead. The [Collatz common suffix](https://github.com/eliottcassidy2000/abstract-structures/blob/322c31cd9f4e5ab1f9f52ba4a60d734c80f45c25/research/collatz-common-suffix-sharp-post-spill-two-thirds-law.md) likewise requires one common readout across several landings, not several independent reads.

Scope: raw joint second moments. No multivariate local limit theorem or Mondrian optimum window law follows from the covariance alone.
