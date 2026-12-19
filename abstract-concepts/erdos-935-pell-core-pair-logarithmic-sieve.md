# A logarithmic saving for the large-fraction exceptions in Erdős 935(iii)

For fixed block length k≥3 and fixed η>0, the number of starts n≤X for which the powerful part of the product is at least η times the product is
```
O_{k,η}( X^(2/5) / (log(2X))^(1/5) ).
```
This is unconditional. It refines the [direct cubic-core/Pell count](https://github.com/eliottcassidy2000/each-problem/blob/58d339d0a51e7896a5e3b5f052f7dc7159f14107/erdos-935/powerful-block-sharp-comparison-and-thin-exceptions.md) using the named local residues before counting coefficient pairs. It is not a pointwise upper bound.

## Separate the large-core tail
Write n+i=q_i b_i³ a_i², with q_i the valuation-one product and b_i the squarefree odd-valuation-at-least-three core. The [fixed-window exact comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/8739ac2bec5d8bf483d56575e5a56920de5cdd6a/abstract-concepts/erdos-367-935-exact-local-powerful-block-conversion.md) implies ∏ q_i≤C_k/η, so the q_i range over a finite list. On Y≤n<2Y, starts with either of b₀,b₁ exceeding B cost O(sqrt(Y/B)), by summing sqrt(Y/b³) over b>B. For the rest fix q₀,q₁, and put A=q₀ b₀³ and D=q₁ b₁³.

Each coefficient pair supports at most one start in this dyadic interval. For a solution n=A x², n+1=D y² consider u=√D y+√A x. The ratio of any two different such u values, taken greater than one, has sum with its reciprocal equal to twice an integer, by the Pell norm-one calculation. It is therefore at least 2+√3. But u=√(n+1)+√n varies by a factor less than 2 in the interval.

## Sieve the coefficient pairs themselves
At any odd p not dividing q₀q₁, if p divides b₀ but not b₁ then reduction of D y²−A x²=1 forces D to be a nonzero square modulo p. If p divides b₁ but not b₀, it forces −A to be a nonzero square. Both cores divisible by p is impossible. Thus the forbidden pairs modulo p consist of one joint zero and (p−1)/2 on each axis, exactly p of the p² pairs. Cubing preserves the square character of nonzero residues, so both half-counts are exact. Directly verified on 573 prime/cofactor combinations through p=97.

Here is a self-contained upper sieve. For squarefree d of good primes the simultaneous forbidden set has d residue pairs modulo d. Its count in the B by B box is B²/d+O(B+d), by CRT and counting each coordinate progression. Use squarefree good divisors d≤L, λ₁=1. For a pair let J encode its forbidden primes p≤L. The nonnegative weight (∑_{d|J}λ_d)² equals 1 on survivors. The summed main term is B²∑_{d,e}λ_dλ_e/[d,e]. The identity gcd(d,e)=∑_{r|d,e}φ(r) rewrites the quadratic as ∑_r φ(r) u_r², with u_r=∑_{r|d} λ_d/d.

Set G=∑_{r≤L, good squarefree}1/φ(r), and take u_r=μ(r)/(φ(r)G) on the allowed divisors. Invert by Möbius to get λ₁=1 and the quadratic 1/G. Also |λ_d|≤d/φ(d)≤d: in the inversion sum, r=da is squarefree, φ(da)=φ(d)φ(a), and the remaining sum is at most G. G is ≫log L by the positive density of squarefree integers coprime to a fixed modulus and partial summation. The total error is O((B+L²)L⁴). Taking L=floor(B^(1/8)) gives a coefficient-pair count O(B²/log(2B)), with constants allowed to depend on the finite q bank.

Balance B²/log(2B) with sqrt(Y/B) at B≈Y^(1/5)(log(2Y))^(2/5). This gives the claimed estimate on the dyadic interval, and summation is dominated by the largest scale. The two-sided local sieve does not assert that a surviving pair has a Pell solution, nor that its third consecutive term passes the full powerful-fraction test. Using a genuine third-term condition is the next opportunity to improve the power rather than just the logarithm.
