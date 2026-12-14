# The Gaussian row law can retain residuals much nearer saturation

In the [three-target joint Gaussian law](https://github.com/eliottcassidy2000/math/commit/7fb67a3eb7aa2bd18bfb6125bd19c38b93c3059d) replace the lower residual cutoff exp(sqrt L) by H=L h(L), where L=log log X, h(L) tends to infinity and H≤exp(sqrt L). The same three independent Gaussian limits hold, for counts centered at C(A L−log H)((1−ε)L−3 log L). The key is not to insist on exact equality between counts of contacts and counts of rows: it suffices that their difference is o_P(L).

The sharper elementary tail is Σ_{m>H}φ(m)^−2=O(1/H). To prove it let f(m)=(m/φ(m))² and write f=1*g with g nonnegative supported on squarefree integers and g(q)=(1−1/q)^−2−1=O(1/q) for each prime q. Then Σ_{m≤T}f(m)≤T Σ_d g(d)/d=O(T), since the Euler product converges. Dyadic summation against m^−2 gives the claim. Thus the expected number of row pairs sharing the same row but using two auxiliary primes is O(L²/H)+o(1)=o(L) by the same two-factor moment transfer. Markov gives the needed o_P(L), not probability-one absence. The expected loss from overlapping target labels is also o(L), since Σ_{m>H}2^ω(m)/φ(m)² tends to zero.

To see the conditional centered moments without the old exponential cutoff, write W for the weighted small-modulus coincidence sum in the source. For any fixed r, Minkowski's inequality gives
```
||W||_r ≤ Σ_{m>H} O((1/φ(m)) (2^ω(m)/φ(m))^(1/r) = o(1).
```
Indeed for fixed r the sum is absolutely convergent by elementary subpower bounds, choosing the subpower exponent sufficiently small in terms of r. This replaces the old use of a uniform O(L²) bound multiplied by an exponentially small average collision estimate. The fluctuations of the conditional mean divided by L therefore vanish in every fixed moment. All other Poisson and Bombieri–Vinogradov steps are unchanged, because the upper bound on the small moduli and the auxiliary-prime interval are unchanged.

The centering estimate stays valid by the source's polynomial error in its harmonic sum: H→infinity makes the error o(1) *before* multiplication by the reciprocal-prime factor of order L. For example H=L log L replaces the lost C(1−ε)L^(3/2) rows by a correction of order L log L. This is a certified row statistic, not a theorem for the all-residual count at the exact saturation scale H=O(L), nor an all-prime existence result.
