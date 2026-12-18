# Three disjoint divisor budgets improve the finite-height sieve edge

For the [residual quadratic sieve edge](https://github.com/eliottcassidy2000/abstract-structures/blob/3518f02b7a5a01b264198b56f9c1dcd4ebb68f4c/abstract-concepts/narcissistic-upper-sieve-edge-integer-lag-height-cost.md), let d(T) be the smallest positive log deficit over nonzero integer lags |t|≤T. The lower constant improves from 1/8 to **89/600**:
```
liminf_(T→∞) (log T)^2 log log T · d(T) ≥ 89/600.
```
The known upper constant 3/8 remains. This strengthens the CRT sieve forecast only, not a bound on prime-pair counts.

## Separate the full and partial rebates

Write A={p:p|t}, B={p:p|t²+1}, restricted to the allowed split primes. The two sets are disjoint and their log-costs are at most L=log T and 2L+o(1), respectively. From the [local W table](https://github.com/eliottcassidy2000/math/blob/53c533d02614b5d957c0cafe8cd3ad522bfc4990/research/heraclitus-narcissistic-quadratic-residual-covariance-signs.md), p∈A has deficit zero, p∈B has deficit (2+O(1/p))/p³, and every other prime has deficit at least (5+O(1/p))/p³. Keep the third divisor budget rather than pricing all other primes at the same rate.

Let C={p:p|t²+4}, again among allowed primes. For p>3 the three sets are pairwise disjoint. Their three costs are bounded by L, 2L+o(1), 2L+o(1), respectively. The leading deficits are 0, 2, 5, 6 times p⁻³ in A, B, C and outside. Ignoring simultaneous realizability, their optimal allocation fills A through 2L, B from 2L to 6L, and C from 6L to 10L. Thus the bound from these three budgets is actually
```
2/(4·2²) + 3/(4·6²) + 1/(4·10²) = 89/600.
```
This is stronger than 1/8.

## Dual proof of the allocation

To avoid uniform errors from finitely many primes, discard all p≤p₀ and fix ε>0 so that all nonzero deficits at the remaining primes are at least (1−ε) times their leading values. Put Y₁=2L, Y₂=6L, Y₃=10L, let H(y)=1/[y³ log y], and price a log-cost unit by λ_C=H(Y₃), λ_B=3H(Y₂)+λ_C, λ_A=2H(Y₁)+λ_B. The four possible savings over deficit 6/p³, after paying for each log-cost unit, are 6H(p)−λ_A, 4H(p)−λ_B, H(p)−λ_C, and zero, all multiplied by log p. Since H is decreasing, adjacent savings cross precisely at Y₁,Y₂,Y₃. Thus the pointwise maximum is attained by the three prefix bands stated above. Their total log costs are L+o(L), 2L+o(L), 2L+o(L) by the prime number theorem in the fixed split class, so the difference between their costs and the permitted budgets times the dual prices is o(1/(L² log L)). Subtract the savings from the baseline: the three residual tails have coefficients 2,3,1 starting at the respective endpoints. Partial summation gives the displayed constant, and ε can decrease to zero.

The relaxation lets the three integers t, t²+1, and t²+4 spend their prime budgets independently. An improvement beyond this lower bound would benefit from showing that their small-prime coverage cannot all be close to the ideal bands simultaneously.
