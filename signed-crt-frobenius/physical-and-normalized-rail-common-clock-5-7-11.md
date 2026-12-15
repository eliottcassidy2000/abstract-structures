# One fifth-adic digit changes the common rail clock from two to ten

The [Petersen card comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/bc7d6d380307ccd0d726bc58d20b4f14a01d636f/abstract-concepts/wheel-width45-all-characteristics-and-petersen-card-lifts.md) distinguishes a=9/16 (two physical two-halving steps) from b=9/4 (the normalized multiplier) on projective lines. Compare **different iteration counts** of these two actions on the three named local registers at 5, 7 and 11. For every e,f,g≥1, the least positive i for which some nonnegative j satisfies
```
a^i = b^j mod 5^e·7^f·11^g
```
is **2 for e=1, and 10 for e≥2**. Keeping further digits at 7 or 11 changes the required normalized phase j, but does not increase this minimum number of physical moves. This is simultaneous equality of the two diagonal actions; testing only their fixed-card sets is weaker.

## The common divisor between two clock lengths is the obstruction

At 5, a≡−1 and b≡1, so i must be even. For even i, a^i lies in the principal units and b generates them since v₅(b−1)=1. Furthermore a²−1 has valuation two. Thus when e≥2 the local discrete logarithm j is necessarily 0 mod 5, including when a^i is locally the identity. Its congruence modulus is 5^(e−1).

At 7, a≡1, b≡4, and v₇(b³−1)=1. Therefore b generates the order-three residue subgroup together with all principal units; a is in that group at every depth. This gives a unique j mod 3·7^(f−1).

At 11, a≡4=b³ and b≡5 has order five. Also b⁵−1 has valuation one, so the same subgroup argument at every depth gives a unique j mod 5·11^(g−1), with j≡3i mod 5. The only overlap between distinct congruence moduli for j is the factor 5 between the first and third registers when e≥2. There the two congruences agree iff 5 divides i. CRT now gives existence for every even i at e=1, and every i divisible by ten at e≥2. When compatible, j runs through one class modulo 3·5^max(1,e−1)·7^(f−1)·11^(g−1).

For example mod 5·7·11 the first pair is (i,j)=(2,6). At mod 25·49·121 the first physical time is ten, with normalized phase j=75 mod 1155. These and all twelve combinations 1≤e≤3, 1≤f,g≤2 were replayed by directly enumerating the two cyclic subgroups.

## Local time compatibility is not a global identity

No positive integers i,j give equality a^i=b^j over Q: the 3-adic valuations force i=j and the 2-adic valuations then force i=j=0. More quantitatively the nonzero integer 9^i·4^j−9^j·16^i must be divisible by the whole marked modulus, and its magnitude is at most 16^(i+j). Hence i+j≥log₁₆(5^e·7^f·11^g). The physical time can stay fixed at ten throughout the finite clocks, but the least matching normalized time must grow when some depth tends to infinity.

This is a compatibility of **time residues** through their common factor five, not the [opposing CRT square signs at 21](https://github.com/eliottcassidy2000/math/blob/ee1a6fd333995aaef8549d557e786a814d116545/research/petersen45-signed-crt-baer-height-and-oriented-read.md), the Ogg-prime classification, or the condition that an actual integer rail follow the prescribed moves. It is also independent of the [width-45 integral index comparison](https://github.com/eliottcassidy2000/math/blob/f84ef4ecc895e7c0667808a7493a7a4d759132de/research/gilbreath-width45-oriented-switch-minimum-integral-index.md).
