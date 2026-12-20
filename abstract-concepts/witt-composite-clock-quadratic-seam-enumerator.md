# Composite clocks and the full quadratic three-seam weight enumerator

Extend [Neményi's prime-clock seam distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7bd172b71d8791ad9871171f2554f86e7fa95572/research/nemenyi-project11-first-quadratic-seam-distance.md) to every odd m≥7. Set n=m−1. The invariant seam-only scalar functions at Boolean cap n+2 have exactly the [three quadratic profiles](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cb6537b998e05e15065c8b53a3a083548f5b1c3/research/nemenyi-project11-three-seam-all-degree-spectrum.md), with their three constants XORing to zero.

## Factor the clock, then count active polar blocks

Factor the nontrivial cyclic regular module by the irreducible factors of (X^m−1)/(X−1) over F₂. Each occurs once because m is odd. Pair reciprocal factors, allowing a factor to be its own reciprocal. The nontrivial factors all have degree at least two. One normalized invariant quadratic exists for each invariant alternating form, by odd averaging and absence of invariant linear forms. The invariant form decomposes over the following blocks.

* A distinct reciprocal pair of degree e adds either no rank (one choice), or rank 2e with positive signed bias (2^e−1 choices). The invariant pairing between the two simple modules has one scalar parameter in F_(2^e); every nonzero pairing is nondegenerate and both halves are totally isotropic.
* A self-reciprocal factor of degree e adds either no rank (one choice), or rank e with negative signed bias (2^(e/2)−1 choices). Represent its alternating polar form as Tr(c x y^(2^(e/2))). Symmetry forces c into the half-degree subfield, and then alternation is automatic. Every nonzero c is nondegenerate. If the clock eigenvalue has exact order d, then 2^(e/2)≡−1 mod d. Every nonzero vector of this summand has orbit length d, so the zero count is 1 mod d. The two candidate counts are 2^(e−1)±2^(e/2−1): only the minus sign is 1 mod d, because d is odd and >1.

Multiply these independent rank-and-sign factors. A term of rank r and sign ε contributes normalized one-seam weight 2^(n−1)−ε·2^(n−r/2−1), with rank zero interpreted as weight zero. This works at composite m even when some simple factors have smaller clock order: use their own order d, not m, in the sign test. If A(z) is this normalized one-seam weight enumerator including the zero profile, define B(z)=z^(2^n−1)A(z^(−1)), its punctured complement enumerator. Since the seams are disjoint off the origin and either zero or two constants are one, the entire scalar pinned seam-only enumerator is

    A(z)^3+3 A(z) B(z)^2.

This is a support enumerator on quotient squares, not a geodesic edit enumerator.

## Distance at composite clocks

Let R be the smaller of the minimum rank 2e of any distinct reciprocal pair and the sum of the smallest two degrees of distinct self-reciprocal factors, ignoring an unavailable alternative. At composite m there are nontrivial factors of at least two distinct eigenvalue orders; hence at least one alternative exists. The least nonzero normalized weight is the least-rank positive-sign term,

    D = 2^(n−1)−2^(n−R/2−1).

A single such seam attains D. A configuration using two constants one cannot be lighter: every normalized quadratic has weight at most 3·2^(n−2), so the two complemented punctured seams pay at least 2^(n−1)−2 > D for n≥6. The same distance holds for a two-bit patch by taking a nonzero bit for the lower bound and setting the other to zero. E.g. m=9 has self-reciprocal factors of degrees 2 and 6, so R=8 and D=120. At m=15 a degree-two and a degree-four self-reciprocal factor give R=6, hence D=7168. The [atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinction here is between a divisibility clock and the actual invariant factors of its marked representation.
