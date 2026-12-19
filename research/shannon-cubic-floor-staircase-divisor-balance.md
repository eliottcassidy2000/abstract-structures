# Cubic floor duality and the F=U+S row quotient

Let C,M,R be the three floor sums in the prompt with p replaced by any n≥2, and let K=(n−1)(n−2). Put Z=#{x mod n:x³=0} and W=#{(x,y) mod n:xy=0}. Then
```
C = n(n−1)²/4 − (n−Z)/2,
M = n(n−1)²/4 − (n²−W)/2,
R = (n−1)K − C + Z−1.
```
The raw areas before flooring agree because sum k³=(sum k)². Reflect k to n−k, or (i,j) to (n−i,j), to pair each nonzero fractional part with its complement. The zero residues carry no penalty. This works also for self-reflecting entries. In the transposed staircase column k contains level r iff k≥ceil(r³/n); for r=1,…,n−1 count K+1−ceil(r³/n) columns. The Z−1 nonzero boundary labels contribute the exact floor/ceiling correction. At prime n, the expressions reduce to the three given formulas, since Z=1 and W=2n−1.

For n=prod p^a, CRT gives Z=prod p^(a−ceil(a/3)) and W=prod p^(a−1)((a+1)p−a): for each first coordinate x, its zero-product row has gcd(x,n) entries. For p, p³, p²qr the Z marks are 1, p², p and the W marks are 2p−1, p²(4p−3), p(3p−2)(2q−1)(2r−1), respectively.

A literal embedding takes a positive label k with k³ not zero mod n to (k,k² mod n) in the multiplication table. It is injective into nonzero-product cells, preserves the residue, and commutes with first-coordinate reflection. Thus 2(C−M) is the exact count of nonzero-product cells outside that cubic mask, not a permutation claim for the cube map.

## The divisor count is on named fibers, not on physical rows

With H_i=sum_(j=1..n−1) floor(ij/n), the complementary read gives
```
H_i+H_(n−i) = (n−2)(n−1)/2 + gcd(i,n)−1.
```
Indeed the paired marks sum to j except when ij has a nonzero remainder, when they sum to j−1. On i=1,…,n−1 the proper gcd label d appears on φ(n/d) physical rows. Keeping one row per label (or giving each row mass 1/φ(n/d)), then deleting the label 1, gives the archive's F. The squarefree and prime subcounts give S and U. In polynomial form, before deleting the label 1,
```
Σ_(1≤i<n) u^ω(gcd(i,n)) v^(Ω(gcd(i,n))−ω(gcd(i,n))) / φ(n/gcd(i,n))
= prod_(p^a || n) [1+u(1+v+...+v^(a−1))] − u^ω(n)v^(Ω(n)−ω(n)).
```

On p³ match the repeated proper label p² with p. On p²qr match (p²,p²q,p²r) with (p,q,r). Three reads of the same pairing give different answers: the label counts tie, weighting by actual divisor value makes every repeated label heavier, and counting physical rows makes the prime side strictly heavier. On p³ the respective row counts are p−1 and p(p−1). On p²qr the repeated side has qr−1 rows, and the prime side exceeds it by
```
(p−2)(q−1)(r−1)+(p(p−1)−1)(q+r−2)>0.
```
On a prime modulus there are no nontrivial labels. For n=132=2²·3·11 the checked values are C=566248, M=558021, R=1664683, Z=2, W=840. The prime-label and repeated-label sides have 44 and 32 physical rows respectively but three labels each.

Archive links: [F=U+S and its balanced exponent shapes](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/duck_primes_20260925.md); [the named p²qr K₅ star](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/four_against_one_cubic_aliquot_200_20261208.md); [the coprimality wheel that cannot see repeated-prime depth](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/prime_gap_pisano_memory_20261209/ABSORPTION_RULE.md). The last comparison is particularly useful: the quotient table needs the complementary row correction, whereas merely checking coprimality throws away the repeated mark.
