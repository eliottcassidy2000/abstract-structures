# Fixed-count 2/3 synchronization: the full rate curve and surviving rail

Use [Gauss's killed-midpoint shuffle](https://github.com/eliottcassidy2000/math/commit/f2955aaf43d81693bf6b34342c295de93f0ca776) and [Euler's exact run criterion and balanced rate](https://github.com/eliottcassidy2000/abstract-structures/commit/8a70e6218dab46c9c290138a5e7aceb69c1cd47a). These count uniformly shuffled bounded drivers, not prime gaps.

Let m≥1 be the count of driver 2 and k the count of 3. The only midpoints for the cap-three interval are 1 for the even entrance rail {0,2}, and 2 for the odd rail {1,3}. A 3 exchanges them; a 2 fixes midpoint 1 and kills midpoint 2. The marked [K4](gilbreath-marked-k4-contact-reset.md) retains the underlying parity; the midpoint mark distinguishes which of its two integer lifts remain separated.

Write q_0,…,q_m for the lengths of 3-runs around the ordered 2s. All internal q_i must be even for any survival. The parity of q_0 chooses the unique surviving entrance rail, and final surviving midpoint equals its original value if k is even and is exchanged if k is odd. With s=floor(k/2), the exact counts are
```
even entrance survives: binom(m+s,m)
odd entrance survives:  binom(m+s−[k even],m).
```
For the first count the first and all internal runs are even and the last is free, giving generating function (1−z²)^(-m)/(1−z). For the second the first run is odd, multiplying that same function by z. Divide their sum by binom(m+k,m) for failure of full synchronization. Checked all 131,054 words of lengths 1 through 16 with at least one 2, including both rails separately.

For any m/(m+k)→p in (0,1), conditional on failure the probability the even entrance survives tends to (1+p)/2 along even k, and equals 1/2 for odd k. Thus a marked bit persists even when the support and limiting proportions are held fixed.

## Fixed-count rate at every mixture and the unique IID equality point

Put A=(1+p)/2 and B=(1−p)/2, and let h denote binary entropy with natural logarithms. Stirling gives per-letter failure rate
```
rho_fixed(p)=exp(A h(p/A)−h(p)).
```
The IID killed matrix with 2-probability p is [[p,1−p],[1−p,0]], so its survival rate is (p+sqrt(p²+4(1−p)²))/2. The fixed-count rate is strictly smaller at every interior p **except p=3/5**, where the two rates are both 4/5.

To see the equality condition directly, let phi(q)=A_q log A_q−q log q−B_q log B_q. Summing survival counts weighted by IID word probabilities over all counts gives exponential rate equal to the maximum of phi(q)+q log p+(1−q)log(1−p). This elementary Laplace step follows from Stirling uniformly with O(log n) log-factorial error, binomial formulas for the numerator (also bounded at the two endpoints), and at most n+1 compositions. The term at q=p is log rho_fixed(p). The objective is strictly concave because phi''(q)=−1/[q(1−q²)]. Its derivative at q=p is log(sqrt(1−p²)/(2(1−p))), zero iff p=3/5. At p=1/2 this recovers Euler's balanced fixed rate (27/64)^(1/4)≈0.805927 (IID ≈0.809017). In the subsequence m=k=2t the exact failure probability is (4/3)binom(3t,2t)/binom(4t,2t), so its prefactor relative to (27/64)^t tends to (4/3)sqrt(3/2).

Archive cross-reads: [the anti-golden covering-min](https://github.com/eliottcassidy2000/math/blob/dae8f82d2f6fa438f7e479733883bb50bc6e591c/07-reflections/fibonacci-is-the-covering-mins-foil-not-its-lever-the-anti-golden-eisenstein-sibling-klein-S124.md) separates a Fibonacci-looking transfer from a different marked extremizer; [Haar Collatz coalescence](https://github.com/eliottcassidy2000/math/blob/761f3df8e9ec81214061f4e8227ab40b93959d23/01-canon/theorems/THM-4581-haar-coalescence-affinely-related-collatz-orbits-merge-almost-surely.md) keeps the pair coupling, but its Haar tail is not this fixed-count exponential rate; [prime square-sum matching](https://github.com/eliottcassidy2000/math/blob/418329f059cf1e4a323deed670c4aaebf90780e3/01-canon/theorems/THM-4860-the-prime-square-sum-graph-is-bipartite-by-residue-mod-4-two-primes-1-mod-3-are-never-adjacent-chebyshev-bias-obstruction-to-prime-square-sum-paths-none-below-615731-and-the-25-primes-below-100-by-ogg-layer.md) uses fixed part counts rather than IID marginals, a concrete analogue of conditioning here before counting legal paths.
