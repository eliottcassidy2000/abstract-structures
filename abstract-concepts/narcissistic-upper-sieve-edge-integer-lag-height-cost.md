# A finite-height bound for reaching the upper quadratic sieve edge

The [CRT upper-edge law](https://github.com/eliottcassidy2000/abstract-structures/blob/6b4228ce442cc7f931e19f271c70ee179fd2c592/abstract-concepts/narcissistic-residual-sieve-upper-edge-small-window-law.md) gives the probability of a rare residue alignment, while [pointwise corner control](https://github.com/eliottcassidy2000/math/blob/f7c9f68b8b373ce30872050ea3b3730d72dd3668/research/littlewood-sieve-lag-box-pointwise-wiener-coboundary.md) controls cancellation of aggregate forecasts at every starting phase. Here is a deterministic bound on the nearest approach of one nonzero lag.

Write D(t) for the log deficit from the upper edge of the Armstrong residual quadratic sieve product at integer lag t. The local factor at an allowed split prime is 1+(pW_p(t)−16)/(p−2)^4, with W=6,4,1,0. In particular W=6 if and only if p divides t. For T large put d(T)=min_{1≤|t|≤T} D(t), excluding t=0 where the edge is attained. Then
```
(1/8−o(1))/((log T)^2 log log T) ≤ d(T)
 ≤ (3/8+o(1))/((log T)^2 log log T).
```
The order is sharp, but this is a constant bracket, not an asymptotic. If finitely many small-prime factors are removed, the result is unchanged. The statement concerns values of a sieve correction, not counts of prime pairs.

### Lower bound: the actual prime divisors have a common logarithmic budget

Fix η>0. At each sufficiently large allowed prime not dividing t, W≤4, and its deficit relative to 6 is at least (2−η)/p³ by the explicit local factor. The product of the distinct allowed primes dividing t is at most |t|, so their total log-cost is at most log T. Among these large primes the ratio p^(−3)/log p decreases strictly with p. Choose Y=(2+η)log T. The cost of the entire allowed prime prefix through Y is asymptotic to Y/2>log T. No divisor set of cost at most log T can remove more mass p^(−3) than this prefix: compare the missing prefix primes with the added primes above Y; the missing cost is at least the added cost, and its mass per unit cost is higher. Consequently the residual deficit is at least (2−η) times the retained tail Σ_(p>Y, split) p^(−3)~1/(4Y² log Y). Let η decrease to zero.

### Upper bound: take a split primorial

Use t equal to the product of all allowed primes through Y=(2−η)log T. Then t≤T for all large T and every local factor through Y is at its maximum. Above Y each log deficit is at most (6+o(1))/p³. The same tail calculation gives the upper bound on letting η decrease to zero. Both prime-sum estimates are the prime number theorem in the fixed progression 1 mod 4 followed by partial summation.

Thus the lag-height price of entering an upper band of width δ already grows exponentially in 1/√(δ log(1/δ)), the same logarithmic scale as the random CRT rarity, even without making a random-lag assumption. The gap between the constants isolates the genuine competitor: can many split primes not dividing one lag nevertheless satisfy t²≡−1 and soften enough of the tail? An Euler product with independent CRT choices does not alone settle that fixed-height question. The proof uses the same finite budget notion as the [moving twin-shift extremum](https://github.com/eliottcassidy2000/math/blob/a25c77b424784904239e9d234599cb801bc18f35/research/parallel-prime-shift-local-singular-series-uniform-threshold.md), but for summable local deficits and a supremum rather than for divergent local weights and a window mean.
