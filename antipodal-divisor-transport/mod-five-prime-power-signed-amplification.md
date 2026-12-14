# A mod-five separator and prime-power amplification for signed Erdős–Straus ports

Use the [signed upper-port construction](https://github.com/eliottcassidy2000/math/commit/bd6cb30cd84593abaae5291d03dcc77ce82692e3) above a fixed least residual m. Choose the marked prime ports in its admissible band, with the additional condition s≡1 mod 5 for both signs. The progression s≡3 mod 4, s≡1 mod q, s≡1 mod 5 is reduced, so the compressed band for products is no longer needed: the original dyadic band suffices for obtaining any fixed finite list of marks. (The original signed admissibility check still applies.)

**Conditional theorem.** For each positive port s_i, prescribe any integer e_i≥1. The same Dickson forms yield infinitely many p≡1 mod 840 with the same least residual, the same signed marks, and v_{s_i}((p+1)/2)=e_i. They give at least
```
∏(e_i+1) − ∏(e_i even ? 1 : 0)
```
distinct named successful rows, with no extra primality form. In particular one positive prime port forces at least 2⌈e/2⌉ rows by raising its valuation alone. The formula counts this chosen family, not all successes. With no positive ports the formula yields zero.

**Proof.** Set p+1≡2s_i^{e_i} mod s_i^{e_i+1} instead of merely p≡−1 mod s_i. This is a refinement of the original CRT register. At every s_i the input and all old cofactor forms remain units because the residue of p modulo s_i is unchanged and no cofactor denominator contains s_i. Powers in the new progression introduce no new prime in the coefficient; at all other testing primes the existing admissibility argument is unchanged. Dickson therefore supplies the infinitude.

Let d=∏s_i^{a_i}, 0≤a_i≤e_i, with ∑a_i odd. Then d≡3 mod 4 and d divides N=(p+1)/2. The [companion identities](https://github.com/eliottcassidy2000/abstract-structures/commit/727758a17595b8146a4138d166b9b4e646d7393c) give two successful residuals d and 2d+1. Each list is injective on exponent vectors. The two lists cannot collide: every d≡1 mod 5, every 2d+1≡3 mod 5. Neither list collides with a negative mark: the second by residue, the first by unique factorization into positive ports. Each d≥min s_i>m. Twice the number of odd exponent sums is the total number of vectors minus their signed sum, which factors as ∏(1−1+⋯+(-1)^e_i). This gives the formula.

The unconditional part is the finite divisor implication: any hard-class prime p with these valuations has all the named rows, irrespective of how p was found. The conditional part is coexistence of the misses, the specified least row, and these valuations for infinitely many p. The gluing operation separates support from depth: the prime set pays the admissibility cost, while the prime-power exponents control the output count.
