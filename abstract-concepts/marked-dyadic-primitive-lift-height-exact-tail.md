# The limiting marked primitive-lift height has a sharp logarithmic tail

[Hadamard's CRT construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/821ca953c034dee8a0b6bd3c0024d87444476d4f/sources/marked-dyadic-lifts-unavoidable-height-overhead.md) gives worst charts. Here choose a chart a uniformly from vectors modulo M=2^s with nonzero reduction modulo 2, and let H_M be the least infinity height of an integral lift with gcd 1. Fix dimension m≥2. For integer R≥1 the limit P_R=lim_(s→∞) P(H_M>RM) exists, and
```
-log P_R ~ (m−1) δ_m (2R)^m log((2R)^m),
δ_m = ∏_(p odd) (1−p^(−m)) = 1/[ζ(m)(1−2^(−m))].
```
For primitive pairs this is (64/π²) R² log R. The order of limits matters. This is a density theorem for random marked lattice charts, not a bound at every chart or a construction of arithmetic auxiliary sections.

## Reduction to independent residue vetoes

Apart from chart coordinates exactly zero (a probability going to zero), the height box has offsets u∈{−R,…,R−1}^m. For every odd p a lift is divisible coordinatewise by p exactly when u≡−M^(-1)a mod p. Over any fixed finite set of primes these marked residue vectors converge to independent uniform residues by CRT and equidistribution of long integer intervals, also after conditioning on any specified nonzero binary pattern. The other primes are negligible at fixed R: any tested vector has a nonzero coordinate of size at most RM, so a veto prime is at most RM. For each fixed u, counting congruences in the M^m possible charts gives veto probability O_m((1/p+1/M)^m), uniformly for p≤RM, hence O_(R,m)(p^-m). Summing over p>Y and the fixed number of offsets tends to zero as Y→∞. Thus P_R is precisely the covering probability in the independent residue-veto model.

## Small primes leave a deterministic fraction

Write L=2R, K=L^m. After revealing all primes at most L, let N be the number of surviving cells. Uniformly over the revealed marks, N=(δ_m+o(1))K as L→∞. Indeed for fixed z the primes up to z leave δ_(m,z)K+O_z(L^(m−1)) by CRT. Each z<p≤L covers at most (L/p+1)^m≤(2L/p)^m cells. The latter losses sum to O_m(K z^(1−m)), and δ_(m,z)→δ_m. This estimate requires no independence of the marks used by the small primes.

## Large primes must match distinct cells

A prime p>L vetoes at most one cell. Given the survivors, a complete cover needs N distinct such primes, one for each cell. For the upper bound, sum over injections to get
```
P(cover | small marks) ≤ N! · e_N({p^-m : p>L})
                     ≤ N! N^(-mN) ∏_(p>L) (1+(N/p)^m).
```
Here e_N is the elementary symmetric function; the second inequality extracts the coefficient at positive argument N^m. The log of the product is O_m(N), even if the primes are replaced by all positive integers: below N use log 2 + m log(N/j), above N use (N/j)^m. Stirling gives the upper bound exp(−(m−1)N log N+O_m(N)).

Conversely, choose N specified primes in (C N log N, 2C N log N] with C sufficiently large (the prime number theorem). They are all larger than L. The events matching them bijectively to the N survivors are disjoint, since a chosen prime cannot hit two cells. Their total probability is N! times the product of the p^-m, at least exp(−(m−1)N log N−O_m(N log log N)). Other primes can only help the cover. Uniform substitution of N=(δ_m+o(1))K completes the result.

The proof separates a CRT density calculation, a genuinely injective matching step, and an elementary symmetric-polynomial bound. In particular treating different cells as independent would give the wrong leading coefficient: the scarce object is a distinct large prime for every uncovered site.
