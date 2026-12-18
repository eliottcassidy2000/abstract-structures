# Automorphism counts for the three optimal filtered binary Witt corner types

The [ternary filtered rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fd3f8f54dea4f3f7ca77f436f7aae3d99c5b055/sources/witt-binary-ternary-corner-filtered-rigidity.md) reduces every optimum at binary cutoff L≥4 to a truncated normal-crossing form. Here we count all automorphisms, including those acting trivially on the associated graded tangent space. The calculation also applies to split-axis forms in any number d of coordinates, without claiming their optimality for d>3.

Put n=L−1 and D=(n−1)n^(d−1). Over the algebraic closure the algebra is S=K[x_1,…,x_d]/(x_i^n). A form over F_q, q a power of two, has Frobenius permuting the split axes by a permutation σ, after a rescaling of the axes. If its cycle lengths are ℓ_1,…,ℓ_j, then its F_q-algebra automorphism group has order

    |C_{S_d}(σ)| · q^(d(D−1)) · product_i(q^(ℓ_i)−1).

The rescaling exists by ordinary finite-field norm descent: along each orbit choose a linear factor over its field of definition and transport it by Frobenius. The normal-crossing forms are classified by the cycle partition. Indeed an isomorphism must match the axes seen in tangent space, and over a finite field a Frobenius-equivariant permutation between such normalized orbits descends.

## Why the higher-order part has this size

The tangent linear map is monomial. To see this, use the degree-n relation space in the polynomial ring on the tangent space: it is spanned by x_i^n; its only projective pure n-th powers are the axes, since a linear combination involving distinct x_i,x_j contributes the mixed term x_i^(n−1)x_j with coefficient n=1 in the field. Therefore after the axis permutation each image has the form y=x_i u+v, with u a unit and v independent of x_i of order ≥2. In fact v=0. If its lowest order is t, then in y^n the first surviving homogeneous term of the binomial expansion is x_i^(n−1) times the lowest term of v times u(0)^(n−1). It is nonzero in the box. Terms with two or more v factors have degree ≥n−2+2t>n−1+t, and (x_i u)^n=0. This contradicts y^n=0. Conversely any choices x_i→x_i u_i with u_i units give an automorphism, since the relations hold and the tangent map is invertible.

Thus each multiplier u_i is freely specified modulo Ann(x_i)=(x_i^(n−1)), a space of dimension D, and its constant coefficient is nonzero. Over a Frobenius orbit of length ℓ choose one such unit fixed by the ℓ-th Frobenius. That condition permutes the remaining monomials; an orbit of b monomials contributes q^(ℓ b) choices, because one coefficient in F_(q^(ℓ b)) determines the rest. The constant monomial contributes q^ℓ−1. Axis permutations contribute precisely the centralizer factor.

For d=3 over F₂, the split and quadratic-pair forms both have 6·2^(3(D−1)) automorphisms, but the cubic-cycle form has 21·2^(3(D−1)). Their named cubic orbit sizes are 28, 28 and 8, by dividing |GL₃(F₂)|=168 by the corresponding linear stabilizers 6, 6, 21. At d=2, n=3, direct enumeration of pairs of images of x,y in the nine-dimensional binary split box gives 2048 automorphisms, matching the formula. The arithmetic form under F_(q^b) has permutation σ^b, so the same rule gives exact filtered automorphism counts after any finite base change.

## Archive comparisons

- [Heawood guard types](https://github.com/eliottcassidy2000/math/blob/fae576085beb3bab9765e610a1d743cf79f0ac0b/05-knowledge/results/lagrange_blue_heawood_two_marked_three_guard_types_20261211.md): a common observation budget does not identify the orbit. Here even the full group order agrees for two distinct forms over F₂.
- [The tournament decoupling threshold](https://github.com/eliottcassidy2000/math/blob/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11/01-canon/theorems/THM-1935-the-universal-decoupling-threshold-is-n5.md): coarse combinatorial and finer path observables separate. Here the tangent stabilizer omits the independently countable higher-order automorphisms.
- [Three marked sphere signatures](https://github.com/eliottcassidy2000/math/blob/8b64c968f423a3b237d78dce1e41edd9beb2ae1f/05-knowledge/results/riemann_sphere_triangle_signature_20261208/README.md): the field and chosen coordinates affect what an observer can normalize. The normal-crossing forms agree after splitting, but their Frobenius cycle types are distinct over the base.

## Gilbreath cap-four check

For the [unrestricted-drive two-boundary equivalence](https://github.com/eliottcassidy2000/abstract-structures/blob/f0b26a3be3cff32715f4a2d3a2f427de9ade96e1/abstract-concepts/gilbreath-two-boundary-exact-small-height-fibers.md), enumerate all width-k strips on {0,1,2,3,4}, count the strip multiplicities per boundary pair and take the maximum. For k=2,…,8 the maxima are 1,2,4,9,23,64,186, verifying the endpoint-family formula as the global maximum through width eight. At k=5,6,7,8 there are exactly two maximizing boundary records. This is finite only; all-width optimality and actual prime occurrence are not claimed.
