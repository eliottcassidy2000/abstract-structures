# Exact all-frequency phase-blind ambiguity at rank six

The [triangular-number Satake bank](https://github.com/eliottcassidy2000/abstract-structures/commit/f0ae877a1a4dfd6e2b04f38bece7dff879d5a97e) recovers the entire ratio polynomial and hence the largest root modulus. Does this recover the packet after removing common phase and conjugation? No even among tempered, determinant-one rank-six packets, and even when *every* trace magnitude is known.

Take [Bloom's homometric pair](https://doi.org/10.1016/0097-3165(77)90013-9):
```
A={0,1,4,10,12,17},   B={0,1,8,11,13,17}.
```
Their positive pairwise differences each run through {1,2,…,13,16,17}, once each. They have the same endpoints, are not translates, and the reflected set 17−A={0,5,7,13,16,17} is not B.

For real t with t/(2π) irrational, form two packets by taking exp(it(a−mean(A))) and exp(it(b−mean(B))) respectively. Each coordinate is unit, so each packet is reciprocal-conjugate. Both products are exactly one by centering. For every integer k, squared trace magnitude is the sum of exp(ikt(a−a')), so the entire magnitude sequence agrees by equal differences. Yet the packets are not related by any common rotation or conjugation followed by rotation. Comparing a fixed matched element to all others would identify the differences in the rational exponent labels exactly: if exp(it x)=exp(it y) for rational x,y then x=y. A rotation would thus force a translation and conjugation a reflection of the corresponding original integer sets. The same counterexample exists with roots of unity: take t=2π/M with M>34 divisible by six, or more generally with M>34 and still retain the centered exponents; a matched element reduces the comparison to differences in [−17,17], where reduction modulo M is injective.

**One third-order statistic separates these specific packets.** Their complex bispectra at (1,1), viewed as functions of t, are C_A(t)=p_A(t)^2 conjugate(p_A(2t)) and likewise for B, with p(t)=sum exp(it times a). The common-phase and centering factors cancel. In C_A the coefficient of exp(33it) counts ordered triples a+b−2c=33: it is zero (the only candidates near the top with c=0 are 17+17=34 or ≤29, and c≥1 lowers the maximum to 32). This coefficient is equally zero for B, but some coefficients differ, as the replay extracts explicitly. This last assertion is best checked directly by the short replay below; it illustrates what changes when a three-label relation is retained instead of a two-label difference.
```js
const E=[[0,1,4,10,12,17],[0,1,8,11,13,17]];
const bc=(L,j)=>L.flatMap(a=>L.flatMap(b=>L.map(c=>a+b-2*c))).filter(x=>x===j).length;
const J=Array.from({length:69},(_,i)=>i-34);
if(!J.some(j=>bc(E[0],j)!==bc(E[1],j)))throw Error('bispectrum collision');
```
Only a finite reciprocal-conjugate packet model is claimed: no assertion is made that these particular tuples occur as a given global automorphic representation's local data. Homometry preserves the radial decision by the ratio theorem even though it defeats phase recovery.
