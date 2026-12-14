# The divisor companion count has a limiting multiplicity correction

For the [explicit companion family](https://github.com/eliottcassidy2000/math/commit/41420dddbd49be3e805914fbed171dd1daf2f1c2), let p be uniform among primes up to X with p≡1 mod 840. Put N=(p+1)/2, and let A(N) count its divisors congruent to 3 mod 4, equivalently the distinct rows in that family. Then
```
A(N) / 2^(ω(N)−1)  → in distribution  ∏_(ℓ≥11 prime) f(V_ℓ),
f(0)=f(1)=1,   f(a)=(a+1)/2 for a≥2,
P(V_ℓ≥a) = 1/φ(ℓ^a) for a≥1,
```
where the V_ℓ are independent. The infinite product has almost surely only finitely many nonunit factors. In particular the limiting probability of exact squarefree-scale count, A(N)=2^(ω(N)−1), is the positive constant
```
∏_(ℓ≥11 prime) (1−1/[ℓ(ℓ−1)]).
```
Thus the multiplicity correction is tight but not usually a single deterministic multiplier. This is a distribution theorem for this named family, not a bound on all representations or a proof for every input.

## The two pieces must be controlled separately

On p≡1 mod 840 the primes 2,3,5,7 never divide N. For any fixed finite set of other primes and fixed valuation thresholds, CRT and the prime number theorem in fixed progressions give exactly the independent local limits displayed above. This is the fixed-window input of [Ford's shifted-prime factor model](https://arxiv.org/abs/2408.03803), and no growing-window version of that model is needed here.

The signed divisor correction in A(N) vanishes whenever some ℓ≡3 mod 4 has valuation one. Within each fixed finite bank these events are independent in the limit, of probability 1/(ℓ−1)−1/[ℓ(ℓ−1)]=1/ℓ. Their probability of total absence tends to zero as the bank grows, by divergence of reciprocal primes in that progression. Hence with probability 1−o(1), A(N)=τ(N)/2. On that event the normalization is exactly ∏ f(v_ℓ(N)).

To remove the fixed prime window, bound the probability of any square divisor ℓ²|N with ℓ>T. For T<ℓ≤X^(1/4), Brun–Titchmarsh on the progression modulo 840ℓ² bounds the probability by O(1/φ(ℓ²)), uniformly for large X. Summing gives O(1/T). For ℓ>X^(1/4), count integers instead: each ℓ² divides p+1 for at most X/ℓ²+1 sites, and ℓ≤sqrt(X+1). The sum is O(X^(3/4)), negligible relative to the number of input primes. The resulting truncation in probability proves convergence of the product law and of the exact-count event by the same finite-bank approximation. In the limit Borel–Cantelli also follows from ∑ P(V_ℓ≥2)<∞. This is the divisor exponent-box distinction in concrete form: the set of primes sets the exponential scale, but repeated factors set a separate finite correction.
