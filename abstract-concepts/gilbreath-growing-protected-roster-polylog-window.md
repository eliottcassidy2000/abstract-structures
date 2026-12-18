# A growing exact wheel roster needs only a polylogarithmic width loss

In the [growing protected-roster theorem](https://github.com/eliottcassidy2000/math/blob/85d9650e76700678d65b3f1f526b86dd7c5b6b5c/research/gilbreath-wheel-exact-growing-protected-survivor-pattern.md), improve the upper width scale z exp(−O(k)) to z/(log(2+k))^C. The same assumptions and range 1<=k<=c log z/log log z apply, with adjusted fixed constants. More precisely any integer H in
```
z^0.9 <= H <= c_1 z/(log(2+k))^C
```
admits every specified roster of k distinct reads locally admissible through 2k, and no other read need survive in the wheel through z.

Use the cited result's notation: the product resultant R_e(i) has degree 4k and fixed prime support in its leading coefficient; at any other prime its number of roots is at most min(p,4k). After conditioning on the protected reads, the survival probability of one unwanted read is at most the original O(1/log z) times a polylogarithmic factor in k from primes through 2k, times prod_(p|R_e(i))(1+C_0/p). Fixed exceptional primes are absorbed separately. Average the latter product over i by expanding into squarefree divisors. CRT and the interval root count give
```
Σ_i prod_(p|R_e(i))(1+C_0/p)
 <= (H+1) prod_p [1 + C_0 min(p,4k)/p²]
      + Σ_(D<=X, squarefree) (4C_0 k)^omega(D)/D,
X <= (C_2(1+H)^4)^k.
```
The residue-dependent improvement is in the first product. For p<=4k its logarithm is O(sum 1/p)=O(log log(2+k)); for p>4k it is O(k sum p^(-2))=O(1), even using all integers there. Hence this product is at most a fixed power of log(2+k), not exp(O(k)). The second sum is unchanged: bound it by (1+log X)^r with r=ceil(4C_0 k), via the ordered divisor function on squarefree D. It is at most z^0.8 when c is sufficiently small, absorbed by H>=z^0.9.

Thus the expected unresolved demand count is O(H (log(2+k))^C/log z). Setting c_1 small ensures spare capacity for the upper-half reserve primes. Each demand excludes only O(k) such primes by its resultant size; each offset has asymptotically z/(4 log z) eligible splitting primes, so greedy distinct assignment still works. The rest of the proof is unchanged: choose a root at the assigned prime, preserve every named survivor, and use CRT. At k on the order of log z/log log z the width loss is only a fixed power of log log z, rather than exp(O(log z/log log z)).

This is modular exact-pattern realization only; the protected values are not thereby prime.
