# One auxiliary-prime bit detects several minimal exponent faces

The [single-coordinate Kummer sensor](https://github.com/eliottcassidy2000/math/blob/f8da614cd6d4df382662576710fd52f69ed3d66a/research/gilbreath-signed-shell-kummer-auxiliary-sensor.md) reads a single shifted exponent. The [exact multiface cancellation](https://github.com/eliottcassidy2000/math/blob/37fd1336dcaac99567373d580eeca12cab19a9ab/research/gilbreath-primorial-signed-shell-exact-face-cancellation.md) instead pins several exponents simultaneously. The [atlas shell-register card](https://github.com/eliottcassidy2000/abstract-structures/blob/4dbf040daec6ede4a5bda67229585d5619fe765c/abstract-concepts/gilbreath-thin-shell-convergent-gap-and-growing-register.md) distinguishes a full register from the information actually needed for a decision. For all-minimal faces, one cyclic quotient and one bit suffice, with a sharp finite cutoff linear in log height and no product of coordinate ranges.

## Exact finite-cap result

Let P be a fixed prime support, I a nonempty set of pinned primes, c a fixed positive multiplier, and D0=c∏_(p∈P)p. For drifts D=D0∏p^(x_p) with x_p≥0, target the face x_i=0 for all i∈I. This is exactly the residual set for alternating unit shifts at the marked primes. Let X≥D0 be the cap and p_* the smallest pinned prime. Put
```
B = floor(log(X/D0) / log p_*).
```
For every m>B with gcd(m,∏p)=1 and m≥2, choose an auxiliary prime Q with power-residue map χ(x)=x^((Q−1)/m) mod Q. Require χ(p)=ζ of order m at every pinned prime and χ(p)=1 elsewhere. Then the one bit
```
χ(D)=χ(D0)
```
is exactly the face-membership bit **for all drifts D≤X**, hence inside every shell under that cap. In fact D/D0≥p_*^(Σ_(i∈I)x_i), so the exponent on ζ is a nonnegative integer at most B, and reduction mod m is zero precisely when that integer is zero.

Such primes exist by the same Kummer calculation as the single-coordinate sensor, now with a vector all of whose pinned coordinates are 1. It is primitive; multiplying by units gives a conjugacy class of size φ(m) in a group of size φ(m)m^|P|, so the selecting primes again have density m^(−|P|). Exclude primes dividing c. This is density over auxiliary primes for a fixed m, not a bound on the least auxiliary prime as m grows.

**Sharp uniform converse.** Any homomorphic report into a cyclic group of size m≤B identifies D0 and D0 p_*^m, because the order of the image of p_* divides m. They have opposite face membership and both satisfy the cap. No function of such a report can work uniformly over the full cap. This converse does not apply to a single given shell that excludes one member of the pair, or to reporting the full auxiliary residue rather than its order-m quotient.

## Certified two-pin example

For P={2,3,5}, I={2,3}, m=7, take Q=4943. Direct trial division through 70 and modular powering give
```
2^706 ≡ 3^706 ≡144 (mod 4943),   5^706 ≡1 (mod 4943).
```
Here 144 has order 7 since it is not 1. The bit reads precisely the intersection of the minimal 2- and 3-exponent faces for all D/D0≤127. Quotient order 7 is optimal on that full cap: axis powers through 2^6 force every quotient order at most 6 to alias. At D/D0=128 the given bit first aliases, at 2^7. For fixed m and shells wide enough for the appropriate bulk and facet laws, the bulk bit frequency tends to 1/m, while the target face always returns 1. At this finite cap no asymptotic approximation is needed, even if the facet has only one free prime.

The same-sign character on all pinned primes matters: opposite weights could cause cancellation before wraparound. This detects the all-minimal face, not arbitrary exponent boxes or named individual exponents. Multiface shifts are virtual unless justified by the particular entrance book. No consecutive-prime realization or Gilbreath wall conclusion follows.
