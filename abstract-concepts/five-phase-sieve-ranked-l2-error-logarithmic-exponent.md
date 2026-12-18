# Optimal individual-character squared error has exponent −1

For either mean-one [five-phase CRT forecast](https://github.com/eliottcassidy2000/abstract-structures/blob/bd53b148e0bba340bd3646343037a5a09b553067/abstract-concepts/five-phase-sieve-largest-fourier-coefficient-mass.md), let E_N be the least squared L² error over reconstructions using N individual Fourier characters. The largest-coefficient mass law implies
```
1/[N(log N)^2] ≪ E_N ≪ (log N)^(2κ)/N,
```
where κ=1 for the quadratic split-prime model and κ=2 for parallel twins. In particular log E_N/log N→−1. The bounds do not identify the sharp logarithmic power or constant.

For the upper bound, take the N largest coefficients; Fourier orthogonality makes this selection optimal. Summed ranked absolute mass A(j)≪(log(j+2))^κ implies a_j≤A(j)/j. Summing the squares from j>N gives the upper estimate, by a dyadic decomposition. The role of orthogonality here is exactly to turn an arbitrary best approximation into a one-dimensional order statistic; a denominator cutoff is a different resource.

For the lower bound use only one-prime characters. In the CRT local formula their numerator 2+2cos(2πk d_p/p) is at least 2 for a fixed fraction of k; this is unchanged by multiplication of k by the unit d_p. Each such coefficient is ≫p^(−2). Use primes in [Y,2Y], with Y=C sqrt(N log N), for a sufficiently large fixed C. The prime number theorem in the relevant fixed class (the same input used in the linked mass law) gives ≫Y/log Y primes, each contributing ≫Y characters, so at least 2N coefficients exceed c/(N log N). At least N of them survive deletion. Squaring and summing proves the lower estimate. Fixed omitted primes make no difference here. No numerical claim about actual prime-pair errors follows from this model.
