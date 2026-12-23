# Prime anchor for the twelve-prime cube trade

Use the same eight product marks and twelve distinct prime factors as [the cube trade](./andrica-actual-rough-triprime-cube-trade.md). They also lie inside (p,(sqrt(p)+1)^2) for the **certified prime**

```
p = 1000000000000329999998269738988103463552001.
```

The least and greatest mark are p+420040111899186471102 and p+1522136911897620034566. The square of the latter offset is less than 4p, which verifies inclusion with a strict margin. This is not a claim that there are no primes between these marks or between p and the marks.

## Pocklington certificate

```
F = 1329543086902702296625 = 5^3 * 7^3 * 11^3 * 13^12
(p-1)/F = 752138091537842209792
F^2 > p
2^(p-1) = 1 mod p
gcd(2^((p-1)/q)-1,p) = 1  for q in {5,7,11,13}
```

All identities and inequalities use exact integer arithmetic. For each prime divisor r of p, the order of 2 modulo r divides p−1 and has the full p−1 valuation at the four listed q, so F divides r−1. This forces every prime divisor to exceed sqrt(p), proving primality. There is no unresolved cofactor test.

The search selected candidates p ≡ 1 mod F for smooth F just above sqrt(maximum mark), so the large part of p−1 was known in advance.
