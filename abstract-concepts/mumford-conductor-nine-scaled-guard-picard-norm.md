# The global norm class for all conductor-nine trace guards

The [all-depth local unit law](https://github.com/eliottcassidy2000/math/blob/dbf166aecf4a6e58a2bb916331849279f741c1de/research/shannon-hodge-wild-cubic-all-depth-scaled-trace-guards.md) gives the local relative group at increasing thicknesses. For the cyclic cubic field F=Q(zeta_9)^+, there is an exact global counterpart: **only the norm direction remains after dividing by global units**.

Let R(e,s) be the order in A=Z²×O_F² obtained from the [full conductor-nine crossed order](https://github.com/eliottcassidy2000/math/blob/12dd625eaeec08ac28ccb7a0bef7bc459a18340b/research/nemenyi-hodge-crossed-order-picard-conductors-seven-and-nine.md) by leaving every other condition unchanged, but requiring the complementary cubic coordinate minus the empty rational coordinate at 3 to lie in J=3^e ker(Tr/3)+3^s Z₃, with 1≤e≤s≤2e. Then
```
Pic R(e,s) ≅ (1+9Z₃)/(1+3^(s+1)Z₃) ≅ Z/3^(s−1).
```
At fixed s the answer is independent of e. A class represented by gluing on the complementary cubic factor by the local scalar 4 generates it. The field's order-three Galois action becomes trivial on the global quotient, because it preserves the norm. These are coefficient-order line bundles, not geometric correspondences.

## Explicit global generators for the norm-one plane

Use theta=zeta_9+zeta_9^(-1), pi=theta+1, with pi³−3pi²+3=0, and O=O_F⊗Z₃. Both alpha=−theta=1−pi and beta=theta−1=pi−2 are global norm-one units. They generate U₁/U₃ where U_i=1+pi^iO: modulo pi² they have opposite nonzero first coefficients; the product is 1−pi² modulo pi³. Since each successive quotient has order three, these two independent directions account for all nine classes.

The norm on U₃=1+3O has image 1+9Z₃, by the logarithm and Tr(O)=3Z₃. Hence the same is true on U₁: remove the first two digits by powers of alpha and beta before taking the norm. The norm-one subgroup K₁ is a torsion-free abelian pro-3 group of rank two: it has an open subgroup identified by logarithm with a rank-two trace-zero lattice, and the local cubic cannot contain a primitive cube root of unity. Its cubes lie in U₃ by the binomial theorem, and K₁/(K₁∩U₃) has order nine by the two explicit generator reductions. The cube subgroup also has index nine, so it equals K₁∩U₃. Therefore alpha and beta generate K₁ topologically, by generation modulo cubes. Their reductions fill its image in every finite trace-guard quotient.

## What survives the guard

The logarithm identifies 1+J with J. Indeed J⊂3O, and all terms beyond the linear term in log(1+x) or exp(x) for x∈J have valuation at least 2e in units of 3, by the usual denominators; 3^(2e)O⊂J because s≤2e. The trace of J is exactly 3^(s+1)Z₃. Thus the norm on U₁, modulo 1+J and all global norm-one units, gives the quotient in the display. Any principal complementary component of a global unit has norm 1 after removing its residue sign, so no global unit removes a nonzero class there. The scalar 4 has norm 64=1+63, a topological generator of 1+9Z₃, proving the generator claim.

The other local unit defects are absorbed exactly as in the original order: independent signs fill the sign quotients at 3, and a unit on the singleton cubic coordinate fills the order-seven quotient at 2. The maximal order has trivial Picard group by the same Minkowski check. Consequently the conductor-square Units–Pic sequence gives the claimed global norm class, including the trivial case s=1.
