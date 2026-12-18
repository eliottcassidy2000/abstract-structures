# The three prime-factor budgets at the upper quadratic sieve edge

The [finite-height upper-edge estimate](https://github.com/eliottcassidy2000/abstract-structures/blob/3518f02b7a5a01b264198b56f9c1dcd4ebb68f4c/abstract-concepts/narcissistic-upper-sieve-edge-integer-lag-height-cost.md) bounds the nearest log deficit for nonzero integer lags |t|≤T. Its lower constant 1/8 only charged primes dividing t. Charging the two softened classes separately gives the stronger bracket

    (89/600 − o(1))/((log T)^2 log log T)
      ≤ min_{1≤|t|≤T} D(t)
      ≤ (3/8 + o(1))/((log T)^2 log log T).

Here D is the deficit from the upper edge of the **residual quadratic sieve product**, not an estimate for actual prime counts. The upper bound is unchanged. The new lower constant is sharp for the three-factor logarithmic budget relaxation alone; attainment by an actual integer lag is open.

## Nested layers, not independent tail guesses

Write F_p(w)=1+(pw−16)/(p−2)^4 at each allowed split prime. The [exact local overlap chart](https://github.com/eliottcassidy2000/math/blob/53c533d02614b5d957c0cafe8cd3ad522bfc4990/research/heraclitus-narcissistic-quadratic-residual-covariance-signs.md) gives w=6,4,1,0 according as p divides t, t²+1, t²+4, or none, respectively. These classes are disjoint at the allowed primes. Exactly, the positive log deficit is the sum of these three increments:

| Increment | Included when | Asymptotic weight |
|---|---|---:|
| log(F_p(6)/F_p(4)) | p does not divide t | 2/p³ |
| log(F_p(4)/F_p(1)) | p does not divide t(t²+1) | 3/p³ |
| log(F_p(1)/F_p(0)) | p does not divide t(t²+1)(t²+4) | 1/p³ |

Put L=log T. The three sets of paid primes have respective total log-cost at most L, 3L+o(1), 5L+o(1), simply by taking the logarithm of the three products. For each layer separately, filling the split primes in increasing order is the optimal fractional use of the budget, since the relevant benefit per log-cost decreases. For the asymptotic weight this is immediate from p⁻³/log p. For a finite version with the exact weights, the increment from v to w is

    log(1+(w−v)p/((p−2)^4+vp−16)).

The fraction is decreasing for p>2 wherever the factors are positive: its derivative has the sign of (p−2)^4−4p(p−2)^3−16, which is negative. Dividing by log p preserves the order. One can therefore fill exactly up to a fractional last prime to get finite lower bounds without enumerating lags.

For a layer of budget cL the fractional prefix ends at (2c+o(1))L by the prime number theorem for p≡1 mod 4. The unpaid tail of p⁻³ beyond Y is asymptotic to 1/(4Y² log Y). Using the three positive increments, the total normalized constant is

    2/(4·2²) + 3/(4·6²) + 1/(4·10²) = 1/8 + 1/48 + 1/400 = 89/600.

The asymptotic replacement of exact increments can be made after removing any fixed finite initial segment, with a uniform relative error tending to zero as that segment grows. All discarded deficits are nonnegative.

## What the relaxation cannot see

Allocate the allowed split primes through (2−ε)L to the first class, those from there through (6−ε)L to the second, and those thereafter through (10−ε)L to the third. The disjoint classes then fit individual budgets L, 2L, 2L if the band boundaries are chosen as (2−ε)L, (6−2ε)L and (10−3ε)L. This achieves 89/600 in the limit ε→0 in the budget problem. CRT makes each finite list of local labels compatible, but it does not yield a representative as small as T; the combined modulus can be about T⁵. Compatibility is not a height bound.

Near-equality would force all three paid prefix profiles. To see the rigidity, at a cutoff Y use the marginal rate λ=p⁻³/log p evaluated at p=Y. In the mass loss from a missing prime below Y or an added prime above it, subtract its contribution at the rate λ. The residual loss is its log-cost times |p⁻³/log p−λ|, plus a nonnegative term for unused budget, up to the fractional endpoint. For primes outside a fixed relative neighborhood of Y, this costs a fixed positive multiple of λ per log-cost. Since λL has the order of the whole unpaid tail, o(1) normalized loss forces o(L) misplaced log-cost away from each cutoff. In particular a sequence attaining the lower constant would, up to o(L) log-cost and arbitrarily small relative boundary bands, need the primes in the 2L–6L band to divide t²+1 and those in the 6L–10L band to divide t²+4. It would exhaust the log-size budgets for all three integers at once.

The [random CRT upper-edge law](https://github.com/eliottcassidy2000/abstract-structures/blob/6b4228ce442cc7f931e19f271c70ee179fd2c592/abstract-concepts/narcissistic-residual-sieve-upper-edge-small-window-law.md) describes a different setting. The next arithmetic question is whether one lag of this height can align the three disjoint divisor bands, or whether the shared parameter imposes a new joint obstruction.
