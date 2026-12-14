# Grow the Erdős–Straus fraction bank with the residual

The [two-divisor fourth-power sieve](https://github.com/eliottcassidy2000/math/commit/89824fd586a6af2f6b5c0c2b72af45c37b552c46) uses one square of fraction heights for the entire window, discarding residuals too small for that square. Instead use disjoint logarithmic residual bands and increase the square only when the residual is large enough. The same proof gives every exceptional constant below

    (1/(4 ζ(2))) ∫_0^A min(u/2,1)^2 du.

In particular the integral is A³/12 for A≤2 and A−4/3 for A≥2. Compared to the best single-square lower bound from the cited mass calculation, the improvement is a factor 9/4 for A≤2. It is only a sharper constant for the localized fourth-power log-log bound.

Fix a subdivision 0=u_0<…<u_J=A, with J independent of X. In residual band (log X)^(u_{i-1}) < m ≤ (log X)^u_i use s,t≤(log X)^δ_i, where 0<δ_i<min(u_{i-1}/2,1); ignore the first band. Use one common conditioning modulus 4 lcm(1,…,S_max), S_max the largest divisor cutoff. Its size is X^o(1) as before. The row congruence m≡−r mod 4st ensures st|(p+m)/4 and coprimality with m in each unit cell. Since m>2(log X)^(2δ_i) for large X, all reduced fractions in the local bank are distinct modulo m. Different bands use disjoint residuals, so a large auxiliary prime has no coincident forbidden roots across bands.

The harmonic mass proof of the source now contributes
```
[(u_i−u_{i-1})δ_i²/(4 ζ(2)) + o(1)] (log log X)^3
```
per band, uniformly in the cell. The endpoint error is O((log X)^(2δ_i−u_{i-1})), by summing the individual progression error O((log X)^−u_{i-1}) over the cutoff square. Add the bands first, then multiply by the same reciprocal prime interval factor (1−ε+o(1)) log log X. The Bonferroni bound still uses only the total number of residuals as a per-prime cap on forbidden roots, so neither a varying fraction cutoff nor summing finitely many bands changes its rounding bound. Fixed subdivisions and δ_i approaching their allowed maxima approximate the displayed integral from below; take ε sufficiently small for any strict target constant.

The reusable move is to attach the largest legal fraction square to each scale, instead of choosing one square and paying discarded rows at every smaller scale. No extra divisor multiplicities or independence of candidate representations is assumed.
