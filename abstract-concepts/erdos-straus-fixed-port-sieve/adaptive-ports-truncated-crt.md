# A subexponential adaptive port bank needs no prime equidistribution in its full CRT modulus

The [adaptive prime-power forced-block certificate](https://github.com/eliottcassidy2000/math/commit/fdf5d1f6b2e8f96be9d28e44ed3b704628198238) uses an input bound X and takes Y proportional to log log X to allow its whole CRT modulus in Siegel–Walfisz. For a **one-sided** count of missed prime inputs, truncate inclusion–exclusion instead. For every fixed 0<δ<1, set Y=exp((log X)^δ) and use the same block, lower port cutoff Z, and two tests as in that source. On primes p≤X with p≡1 mod 4 the missed fraction is at most
```
exp(−(δ K_*+o(1)) log log X (log log log X)^2),
K_* = 3 exp(2γ) ζ(2)/(5 ζ(4)).
```
In particular the factorization-free certificate, with explicitly specified ports, misses fewer than any fixed inverse power of log X. This is an upper bound for the missed fraction of this certificate, not a matching asymptotic, an efficient worst-case algorithm, or a proof for every input.

## Count misses in each phase as integers

For an input phase a modulo 4M coprime to 4M and congruent to 1 mod 4, the set of certified residues at port q is fixed. Let c_q be its size and z_q=c_q/q. For integers p in phase a, forbidding these residues gives independent local main terms by CRT. From the harmonic-prime calculation of the cited proof, uniformly in a,
```
μ := Σ z_q = (K_*+o(1)) log log Y (log log log Y)^2,
Σ z_q²=o(1).
```
Replacing q−1 by q changes the harmonic mass by o(1), since q>Z and c_q≤2M². Thus the full independent survival product is exp(−μ+o(1)).

Take an even truncation k between 10μ and 10μ+2. The Bonferroni main-term error relative to the full product is at most μ^(k+1)/(k+1)!, which is negligible compared with exp(−μ). This follows by comparing the same alternating sum under independent Bernoulli events with probabilities z_q. For each chosen port subset of size j≤k, the intersection occupies ∏ c_q classes in one progression modulo 4M times their product. Counting each class up to X incurs discrepancy at most 1. Therefore the sum of all discrepancies per phase is at most (k+1)(1+2YM²)^k. Here k=O(log log X (log log log X)^2), log M=o(log log X), and k log Y=o(log X). Even summing over all phases leaves error X^o(1). The main-term sum over phases is at most X exp(−μ+o(μ)).

Ignore primes p≤Y and primes dividing 4M; their count is likewise negligible. The prime number theorem on the fixed progression 1 mod 4 costs a factor O(log X) when converting the integer upper bound to a missed prime fraction. Since μ≫log log X, that cost is absorbed in o(μ). Finally log log Y=δ log log X and log log log Y~log log log X. Only the **port-side** Siegel–Walfisz estimate in the existing harmonic calculation is needed, not uniform distribution of the input primes modulo the product of all ports.
