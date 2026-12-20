# Alternating two-fold guard blocks beat the repeated-block wheel exponent

[Euclid's fixed block](https://github.com/eliottcassidy2000/abstract-structures/blob/5562cfa3183a616bd53702e073eda0a011767f90/abstract-concepts/gilbreath-two-fold-guarded-union-wheel-exponent.md) has exact full-union wheel exponent 47/20. Replacing a single repeated guard by an alternating pair lowers it to **126840631/67217592 = 1.8870153962…** per hidden bit.

Use (6,16,1,11,16,26) and (26,16,1,11,16,6), sharing the adjacent guard each time. Both have m=16, s=6, d=5 with |g−m|=|h−m|=|m−s|=10. Thus swapping 1 and 11 in either type disappears after two folds in any common exterior. Even scale makes all gaps even. One pair gives two independent swaps and period P=120: the block starts inside the period are 0 and 50. The union of occupied residue types is
    A = (0,6,22,23,33,34,50,76,92,93,103,104).
For r=2n bits, the complete union is A+120·{0,…,n−1}, with two final anchors. An extra block for odd r affects each interval by at most one site.

For p not dividing 120, multiply the wheel by 120⁻¹. Each type becomes one interval of n consecutive positions on the cyclic p-wheel, up to the finitely many end sites. Its maximum gap between interval starts is p G(u)/120+O(1), where G(u) is the largest cyclic gap between the residues uA modulo 120, u≡−p⁻¹ mod 120. Consequently a prime in that unit class forces its inclusion in the scaling factor up to p=(120/G(u))n+O(1). The fixed-modulus prime number theorem gives exponent (1/64)∑_{u}120/G(u) per bit. Any can check the table by multiplying A by the 32 units and sorting:
    gap       18  19  23  26  34  40  46  58  60
    classes    2   2   4   4   4   8   2   2   4
Primes dividing 120 alter the factor by only a bounded amount, and scaling by all required primes suffices. This is the exact least homothetic exponent for this full union, not a bound on the best alternating or general geometry.

The [span-104 guarded wheel search](https://github.com/eliottcassidy2000/math/blob/697d4d1882f5a79cbd79ddfc5722095f10440f14/research/riemann-gilbreath-two-guarded-switches-wheel-floor.md) prices a different optimization, the smallest two-bit span. [Heraclitus's one-fold construction](https://github.com/eliottcassidy2000/math/blob/4c411312994ba681200e6ec8447287adec8bffa3/research/heraclitus-gilbreath-many-shared-selectors-primorial-span.md) has exponent 3/2, but only enforces equality after a different switch geometry. Actual consecutive-prime realization for the construction here remains conditional on Dickson.
