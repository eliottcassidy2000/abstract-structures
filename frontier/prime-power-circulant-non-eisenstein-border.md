# The entire degree-(p-1) circulant border is determined by the first cyclotomic chart

For fixed Laplacian f at a level n=p^a, write g(Y)=f(1+Y)/Y and suppose its finite Weierstrass degree d satisfies d<=e=p-1. Let z be a primitive pth root, beta=z-1, and t=v_beta(g(beta)). For positive connected weights at this level, t is finite. At a=1 the p-primary group is the additive group of Z_p[z]/(g(beta)), with no Weierstrass degree assumption. At a>=1 and d<=e, take its invariant factors padded with trivial factors to rank d; add a-1 to each exponent to obtain the critical group at the stated level. This compares the shortcuts in the same polynomial chart, not arbitrary unrelated graphs on growing vertex sets.

At d<e, t=d and the answer is (Z/p^a)^d. At d=e write t=he+r, 0<=r<e. The answer has r factors of order p^(h+a) and e-r of order p^(h+a-1). If the degree-e Weierstrass polynomial is NOT Eisenstein, t=e exactly, so all e factors are of order p^a. This last case was not covered by the previous Eisenstein argument.

## Proof

The level-one quotient is symmetric in the two generators of its ideal:

    Z_p[[Y]]/(g(Y), Phi_p(1+Y)) = Z_p[z]/g(beta).

The right-hand ring before quotient is a DVR, so its additive exponents are determined by t with the standard division by e. For d<e, the first mod-p unit coefficient at index d gives valuation d, smaller than the valuation e of any earlier coefficient and smaller than the valuation of any later term. For d=e the Weierstrass polynomial P is monic. If it is not Eisenstein its constant coefficient is in p²Z_p. Subtract E(Y)=Phi_p(1+Y). At beta the degree-e terms disappear, and the constant term of P-E has valuation exactly e, while all remaining terms have valuation at least e+1. Since the Weierstrass unit remains a unit at beta, t=e.

For completeness the stabilization for d<=e here works even if O=Z_p[[Y]]/(P) is not a domain. In O, (1+Y)^p-1 lies in pYO: all binomial terms except Y^p lie there, and Y^p lies there since Y^d is in pO and p>d. Once z_j=(1+Y)^(p^j)-1 belongs to pYO, the next factor (as a polynomial in z_j) is p times a unit. Induction keeps this condition at all later levels. O is free of rank d over Z_p, so multiplying the first presentation by p^(a-1) adds a-1 to every padded exponent.

## Three archive parallels

- [Conditional Moore-57 matching carry](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/moore57-balanced-matchings-two-carry-parity-gate.md) explains why an aggregate valuation and named lower carry data must be distinguished. This border identifies a named constant term as the decisive carry.
- [Elliptic Singer return tower](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/05-knowledge/results/elliptic_singer_trefoil_collatz_tower_20261208/README.md) has genuine exceptional later rungs. The local ring computation proves the opposite beyond the first circulant rung: no new exceptions can occur.
- [Gilbreath shared-axis tensor gluing](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/05-knowledge/results/hadamard_gilbreath_tensor_hexagon_shared_axis_gluing_20261212.md) changes the calculation by choosing a common interface. Here exchanging the two equations replaces a possibly nonreduced chart by the fixed cyclotomic DVR.
