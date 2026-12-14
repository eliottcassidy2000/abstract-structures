# A cubic palette counts elliptic points

**Exact dictionary.** Over F_q with q≡1 mod 3, let N count x of cubic color ω with 1+x of color ω². Then 9N=#E(F_q) for E: X³+Y³=Z³. The same Jacobi sum gives the coefficient 27 in 4q=(9N−q−1)²+27M². This is a discriminant/norm identity, not a correspondence with tournaments of order 27.

**Constructive use.** For a multiplicative-orbit quotient of index divisible by three, translate one seed by the kernel of the cubic character. The fields support perfect orbit packing precisely at those indices. See the [CRT ring mechanism](cubic-schur-kernel-transversal.md) for a different way to construct a seed.

**Second construction.** If the golden polynomial is irreducible at p, the projective order of its root is the first Fibonacci index divisible by p. Consecutive projective triples lift by a common scalar. At p=23 the rank is 24 and the quadratic field has 48 doubling orbits, which tile. At p=7 a perfect packing first appears in the cubic field, which does not have a golden root. Thus the cubic character and Fibonacci rails are distinct sufficient constructions. [Proof, seed replay and point count](https://github.com/eliottcassidy2000/math/blob/03b5f42699ffdcfb848290c7b06bdec9f2b0fc5b/research/hardy_schur_palette_fibonacci_and_fermat_cubic_20261214.md).
