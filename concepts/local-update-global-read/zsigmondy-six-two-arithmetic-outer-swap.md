# Zsigmondy's sixth rung has an exact S6 outer-action model

## Arithmetic
The only divisors of 2^6−1=63=3²·7 with exact order six for 2 are 9, 21 and 63.
The two primes themselves have orders 2 and 3. This is the (2,1,6)
exception to [Zsigmondy's primitive-prime theorem](https://zenodo.org/records/2131326),
not an exception to the existence of an exact-order modulus. At 9 the
six-cycle (1,2,4,8,7,5) projects to the two-cycle (1,2) mod 3, each
fiber having size three. At 21, the full order six comes from lcm(2,3),
with no order-six prime power at all.

For the original adjacent pairs (3,4),(10,11),(31,32), their sum is
N_j=7·3^j for j=0,1,2; the same rule gives the rest of the ladder.
The doubling orders mod N_j are 3,6,6,18,54,... . For j>=1 the
order mod 3^j is 2·3^(j−1): an exponent with 2^e=1 mod 3 is even,
and v3(4^m−1)=1+v3(m) by the standard binomial lifting identity.
Combining with the order 3 mod 7 gives the displayed ladder. In
particular 21 to 63 is flat globally, even though the 3-part grows
from two to six. The other Zsigmondy exception, a+b a power of two
at exponent 2, is a distinct local loss: a/b ≡ −1 mod 2^s where
2^s=a+b, and becomes 1 mod 2. Neither statement is a group-tower loop.

## A genuine outer twist, not a quotient
Compare two six-register permutations:

1. One six-cycle: multiplication by 2 on the units mod 9.
2. A three-cycle, a two-cycle and a fixed point: take one doubling
   orbit of length three mod 7, the units mod 3, and a separate
   fixed zero, as a disjoint union.

These are exactly the two classes of order-six elements of S6.
Their cubes are, respectively, a triple transposition and a transposition.
The [outer automorphism](https://arxiv.org/abs/0710.5916) swaps those
involution classes, so it must swap these whole order-six classes.
Up to relabelling, this is an outer swap between a new local lift (mod 9)
and old clocks mounted side by side (mod 7 and mod 3). Neither action
is a quotient of the other: a surjection of two six-sets would be
a bijection, but the orbit structures differ. The actual three-to-one
quotient is the reduction of the mod-9 cycle to mod 3.

For the [six-hole wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/6f61b485ff08184ee8863f78cc2835c6a58fcb1d/concepts/local-update-global-read/s6-opposite-chart-pin-threshold.md),
the outer swap there exchanges the single old-pair flip and the
triple flip given by it together with reversal of the four-hole run.
Taking cubes yields exactly the same pair of involution *types* as
in these arithmetic actions. This does not give a canonical cyclic
ordering of the holes or a dynamical equivalence with Collatz.
