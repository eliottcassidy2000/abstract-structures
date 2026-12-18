# The ternary Witt corner has exact depth clock six over the prime field

This completes the p=3 case of the [two-coordinate corner syzygy bound](https://github.com/eliottcassidy2000/math/blob/2f3786d96a98025fa994b452065cc029dba310cd/research/witt-two-coordinate-corner-sharp-syzygy-bound.md). It is separate from the [canonical old-chart projection](https://github.com/eliottcassidy2000/abstract-structures/blob/80fd74e967ca3435df0197ed001b2503f7f20338/abstract-concepts/witt-corner-faithful-quotient-canonical-old-chart.md), which holds whether or not the optimum descends.

Let a≥2, N=3^a, and work over F_3 in B=F_3[x,y]/(x^N,y^N). The minimum dimension of an algebra quotient retaining x^(N−3)y^(N−3) is
```
(N−2)^2−1   if 2|a or 3|a;
(N−2)^2     if gcd(a,6)=1.
```
Over the algebraic closure it is always (N−2)^2−1. Thus the one-dimensional geometric saving descends at exactly four depths out of six. No monomial or homogeneous restriction on the allowed ideals is needed.

## Why this reduces to a quartic with a degree-one relation

Use the top-coefficient duality in the source note. A witness is a multiplier g with nonzero x²y² coefficient. If its lowest degree is below four, its rank is at least N(N−3)>(N−2)^2 for N≥9, by leading monomial extraction (the worst degree-three leading monomial is pure). Otherwise the lowest component is a quartic, and its rank is a lower bound for the original multiplication rank. The middle-layer syzygy calculation in the source allows coefficient-pair degree at most p−2=1. Degree zero is impossible, since a quartic power of a linear form has zero middle coefficient in characteristic three. A degree-one pair exists precisely when the marked homogeneous quartic divides a nonzero homogeneous relation A x^N+B y^N, with A,B linear. If it exists exactly one middle-layer dimension is saved; without it the rank is (N−2)^2. The named box always attains the latter.

## Two sufficient witnesses and the matching exclusion

* If a is even, use x(x−y)(x²−2y²). The four distinct projective roots lie in F_9 and the middle coefficient is 1. This is the even-depth witness of the source note.
* If 3 divides a, use x(x³−xy²−y³). The cubic z³−z−1 is irreducible over F_3 because it has no root there; all three of its roots lie in F_27. Together with zero they make four distinct roots. The middle coefficient is −1. In both cases the quartic divides x^N y−xy^N.

Suppose gcd(a,6)=1 and a marked quartic divides a degree-one relation. If A,B are dependent, the relation is the product of a linear form and a pure Nth power of a linear form over the algebraic closure. Its quartic divisors are scalar multiples of a fourth power or a cube times a linear form, neither with nonzero middle coefficient in characteristic three. If A,B are independent, the projective roots obey Frob^a(z)=M(z) for a Möbius transformation M in PGL_2(F_3). The roots of this projective equation are simple, since Frobenius has derivative zero while M has derivative a unit at each point in local coordinates. The order b of M belongs to {1,2,3,4}; this follows from the repeated eigenvalue case of order 3 and the split and nonsplit torus cases of orders dividing 2 and 4. On each root Frob^(ab) is the identity, as M is defined over the prime field. Its degree l over F_3 is at most four and divides ab. Since gcd(a,l)=1, l divides b. Choose t with at=1 modulo b. Each of the four distinct roots then obeys Frob(z)=M^t(z). This is itself a quartic projective equation of the form A' x³+B' y³ with A',B' linear. It has zero x²y² coefficient. Four common projective roots make it proportional to the proposed quartic, contradiction.

## Translating the obstruction

* In the [343-site Collatz/square-sum phase clock](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/collatz_branch_separation_343_square_sum_15_20261209.md) the useful shared mechanism is to require an actual Frobenius or transition orbit rather than a match of endpoints; no equivalence to Collatz is asserted.
* [Marked field Frobenius splittings](https://github.com/eliottcassidy2000/math/blob/6ebe74cf3c45d3a0d18cdfdcc23db74570afd2ca/research/witt-first-binary-fixed-bank-separable-rank-gap.md) likewise make rank depend on the rational residue field, but this result minimizes over corner-faithful quotients, not fixed-bank tensor decompositions.
* [Mazur’s cusp charts](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/mazur_allowed_orders_cusp_widths_and_two_descents_20261209.md) also distinguish seeing a geometric object from being able to mark it over the ground field. Here the rational obstruction is exactly a four-root projective equation with a missing middle coefficient. No modular-curve arithmetic is used in the proof.
