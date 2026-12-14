# A local Gaussian law at the Erdős–Straus saturation threshold

The [untrimmed row law](https://github.com/eliottcassidy2000/math/blob/bb2ce67a69f0612177b26f3cadc7055478012504/research/erdos242_untrimmed_near_quarter_gaussian_occupancy_center_erdos_20261214.md) centers the entire one-antipode window. Its proof can throw away the *fluctuations* from the small rows at the global scale. The [nearer cutoff card](https://github.com/eliottcassidy2000/abstract-structures/blob/8fa6dbb7fc90fe0b2f9f26a34f73444dafac45da/concepts/sparse-exception-charging/2026-12-14-erdos-straus-nearer-row-cutoff.md) instead keeps nearer rows but stays above saturation. This note zooms in where an individual row has an order-one probability of being hit, so neither replacing rows by contact counts nor using the sparse Poisson spacing law is appropriate.

Use the same one-antipode observer and auxiliary-prime endpoints Y,Z as in the untrimmed law, and write T=log log Z−log log Y. Fix c>0 and a width w=w(X) with log T=o(w) and w=o(T). Count the distinct rows with m=4x−p≡3 mod 4 and cT≤m<cT+w. Sample p uniformly from primes p≡1 mod 4 in [X,2X]. Put
```
p_m = 1−exp(−T/φ(m)),     b_X = Σ_m p_m.
```
Let B be the Euler product of ℓ/(ℓ−1) over independent odd-prime divisibility indicators of means 1/ℓ. Then the local mean and variance satisfy
```
E R = b_X+o(1),
b_X/w → (1/4) E[1−exp(−B/c)],
Var R/w → σ²(c) = (1/4) E[exp(−B/c)(1−exp(−B/c))].
```
Moreover (R−b_X)/sqrt(w σ²(c)) tends to the standard normal law. Disjoint bands of the indicated type have joint independent Gaussian limits after their own centering and normalization. The center b_X is the finite profile, not its leading asymptotic substituted at square-root precision.

## Transfer at any fixed moment order

For any fixed j specified distinct rows, the proof of the untrimmed law transfers absence of their union with arbitrary power saving in log X. Its weighted step for two rows extends as follows. An auxiliary q assigns at most j distinct reduced residue classes to the union; CRT error at a squarefree auxiliary product d is weighted by at most j^ω(d). Use neighboring Bonferroni cutoffs of order K_j L, where L=log log X. The model's omitted tail can be made smaller than any (log X)^(-D), uniformly in those row choices, since their total weight is O_j(L). The moduli remain at most 4 Z^(K_j L+1)=X^o(1). Apply [Bombieri–Vinogradov](https://warwick.ac.uk/fac/sci/maths/people/staff/hardy/gaps_between_primes.pdf) and Cauchy–Schwarz to the weighted discrepancies. The second factor before the square root is O_j(X(log X)^(j²)) by the trivial error O(X/d) and j^(2ω(d))=τ_(j²)(d) on squarefree d. The first factor saves arbitrarily many logarithms. This is for a fixed j; K_j may depend on the desired error power.

In the independent-q model the absence product for the union is exp(−∑_m T/φ(m)) up to the same power-saving precision, since ∑_q(j/(q−1))²=O_j(1/Y) and the single-mass estimates are uniform. By inclusion–exclusion this agrees with the joint occupancy law of independent Bernoulli variables of means p_m on every fixed set of j rows. Polynomially many in L chosen rows and subtraction of deterministic centers preserve the arbitrary log-power error in each fixed moment. The centered moments thus converge to those of the corresponding independent Bernoulli array, also jointly across disjoint bands. The bounded summands and variance tending to infinity yield Gaussian limits and moment convergence, or one can expand the moments directly, obtaining only pairings at leading order.

## Average the arithmetic profile in the short band

Write B_m=m/φ(m)=Σ_(d|m) μ(d)^2/φ(d). Retaining only bounded primes gives the independent local law on a growing interval in the class 3 mod 4 by CRT. The normalized sum of the omitted nonnegative divisor terms over the interval is bounded by
```
Σ_(d has a prime >P) μ(d)^2/(dφ(d)) + O(log T/w),
```
using at most w/d+1 multiples in the interval and Σ_(d≤O(T))1/φ(d)=O(log T). First let X grow and then P grow. This works for bounded Lipschitz functions of B_m, including the mean and variance profiles with fixed c. Replacing m/T by c costs o(1) after normalization: the profile derivatives with respect to m/T are uniformly bounded for m/T near c because u exp(−u) is bounded. The factor 1/4 comes from m≡3 mod 4. Both factors in the variance profile are positive almost surely. No claim is made about the all-prime conjecture or a local law for other witness banks.
