# Exactly which auxiliary primes create companion collisions?

Start with any finite set D of distinct eligible divisor addresses d≡3 mod 4; D need not come from a quadratic-marker construction. Write M=max D. For an auxiliary prime b∤∏D with b≡1 mod 4, enlarge the list to W_f={b^j d : d∈D, 0≤j≤f}. Whenever W_f divides N=(P+1)/2 term by term for P≡1 mod 8, both W_f and 2W_f+1 give the [actual Erdős–Straus denominator identities](https://github.com/eliottcassidy2000/abstract-structures/commit/727758a17595b8146a4138d166b9b4e646d7393c).

The [silent-square argument](https://github.com/eliottcassidy2000/math/commit/089a00c4a65aca1452a99c4ccd8b99accf3c2f32) allows unbounded simultaneous depths. At a fixed finite visible depth, an exact elementary exception list allows the new auxiliary prime to have **any** marker character.

## Exact collision ledger

Write J₀=#{d∈D:2d+1∈D}. For each ordered pair (d,d') in D² scan the two rational numbers
```
(d'−1)/(2d),      (2d+1)/d'.
```
Every instance of one of them equaling b^j with 1≤j≤f adds one collision. There are no others. In particular the new collisions can occur only for primes b≤2M+1 and the eventual list of exceptions and its depth at each b are obtained by factoring the integer quotients. The exact row count is 2(f+1)|D| minus J₀ and minus this new collision count.

Proof: a collision is b^j d'=2b^i d+1. Both i,j positive is impossible modulo b. If both vanish we get J₀; if just one is positive the displayed quotients are exactly the two equations. Both lists are injective since b divides none of D, so this subtraction has no hidden multiplicity. The same criterion works with a composite auxiliary B≡1 mod 4 coprime to D if 'prime power b^j' is replaced by 'positive power B^j'; all exponents of its prime factors are then linked.

Example: D={11}, from a single positive port of valuation one. The two quotients are 5/11 and 23/11, neither integral. Therefore **every** auxiliary prime b≡1 mod 4 different from 11 works, not just primes that are squares at its marker. For general singleton D={d} with d≥3, neither (d−1)/(2d) nor (2d+1)/d is an integer, so there are no exceptions.

## Ordered independent insertion

Inductively add distinct auxiliary primes b_i≡1 mod 4 with b_i more than twice the maximum current named divisor plus one, then fix any bound f_i on its depth. Every previous collision is preserved and no new one is added. After any finite number of insertions one has 2|D|∏(f_i+1)−J₀ distinct rows, and the most recent depth can grow without bound. No quadratic-residue tests are needed. This does not say that all depths of a fixed arbitrary multi-prime bank can vary independently without collisions: the size guard spends earlier exponent bounds before choosing the next prime.

In the conditional fixed-sign construction, each added prime can additionally be taken bigger than the largest original lower row and negative mark plus one and outside all old progression primes. Then P≡−1 makes all the same cofactor numerators nonzero there. This uses the previous Dickson argument for the infinitude of input primes with prescribed signs, not for collision accounting.
