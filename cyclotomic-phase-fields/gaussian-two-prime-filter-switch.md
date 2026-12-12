# The Gaussian pair at 89 gives two separate prime-power switches

Let K be the two-signed-phase field of conductor 89 with [exact standalone price 6942](two-phase-gaussian-product.md). Its optimal filter is 39=3·13. For q=3 or 13, the exact cost of K composed with the full real cyclotomic field of conductor q^e is
```
min(6942 + q^(e+1), 9790 + q^e).
```
For q=3 take e≥2: the real field of conductor 3 itself is Q and does not impose a prime-power arm. For q=13 take e≥1. The minimizing option switches at e=7 for q=3 and e=3 for q=13.

Use [the independent-arm projection theorem](https://github.com/eliottcassidy2000/math/commit/9becc4931de02d624fc8916a330ef8995514e0d8) to split the composite target with the same common filter G and without increasing mass. If q|G, the second arm costs at least q^(e+1), and G=39 attains it and the standalone minimum for K. If q∤G, the K arm must have only q-free normalized odd multipliers.

Here is the exact restricted minimum. An anchored pair of multipliers (1,55) works with G=55, coprime to both 3 and 13; its normalized common weight is 55. At any weight below 55 a reflected multiplier cannot occur since its size exceeds 89. Each class must use its unique small odd multiplier. Removing a common gcd of the pair reduces its lcm and preserves q-freeness and the phase ratio. It remains to test coprime odd a≤b with ab<55 and a²+b²≡0 mod 89. Then a∈{1,3,5,7}. Their least odd mates are respectively 55,13,81,59 (multiply by 34 modulo 89, then choose the odd positive representative up to sign). Thus the only pair below 55 is (3,13), forbidden for either q. The constrained visible mass is 2·89·55=9790, achieved by the anchored pair, and q^e on the other arm is attained with the same G=55. This proves the formula. The threshold is where (q−1)q^e exceeds 2848.

For any other odd prime q≠89 the standalone filter 39 already leaves the other conductor untouched, and the cost is simply 6942+q^e when q^e is a primitive conductor of its full real field. This model charges visible fixed sites, not the number or size of growing blocks.
