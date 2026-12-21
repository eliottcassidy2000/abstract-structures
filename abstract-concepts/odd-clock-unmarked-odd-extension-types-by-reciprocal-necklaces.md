# Unmarked odd-rotation extensions are reciprocal-factor necklaces with an Arf sign

For each optimal binary mask of an odd ℓ-clock, take an extraspecial minimum carrier E and retain the odd rotation T=J² by forming E⋊C_ℓ with its action as specified by the carrier. Forget all names, including the generator of C_ℓ. The abstract group is determined exactly by the following pair of data:
     
1. the multiplicities of the irreducible factors of X^ℓ−1 in E/Z(E), modulo the permutation of factors induced by raising roots to a unit power modulo ℓ;
2. the Arf sign of E.
     
This classifies the **odd** extension. It is not a classification with the full order-2ℓ shift, nor is it an ordinary-Aut or finite-table halting result.

## Why no extra marked lift survives

E is the unique Sylow-two subgroup and hence characteristic. An abstract isomorphism must preserve the square quadratic form on E/Z(E), and it may change the generator of the cyclic quotient only by a unit. Replacing a lift of that generator by a multiple in E changes the action on E/Z(E) by nothing. This proves necessity.

For sufficiency apply the quadratic decomposition in [Gauss's Arf proof](https://github.com/eliottcassidy2000/math/blob/d2c48c1d984e9ac5e01167fb24a1f67ccded37d2/research/gauss-odd-clock-shared-bit-unmarked-types-arf-rule.md). Each reciprocal pair of distinct factors is a hyperbolic duality whose quadratic form is determined by the multiplicity. A nontrivial self-reciprocal factor is a Hermitian space over its factor field; all nondegenerate Hermitian forms of the same dimension over a finite field are isometric, by diagonalization and surjectivity of the field norm. The invariant quadratic refinement on a nontrivial isotypic component is unique: the difference of two such refinements would be a T-invariant linear functional. On the fixed summand its dimension comes from the factor multiplicity, and its Arf sign comes from the total Arf sign after removing the other summands. Thus the two cyclic actions on the quadratic spaces are conjugate by a quadratic isometry after permitted generator relabeling.

The isometry lifts to an isomorphism of the extraspecial groups, by lifting a basis and using the commutator and square presentations. The kernel of Aut(E)→O(E/Z(E)) consists exactly of the linear central twists, and is a 2-group (such a twist fixes the center and adds a linear functional to the lifts). The two odd-order lifts of the now identical cyclic group are complements of that kernel in its inverse image, and so conjugate by Schur–Zassenhaus. If the odd action has a smaller image than C_ℓ, both maps into the lifts factor through that same image: an odd image cannot intersect the 2-group kernel. Hence the two semidirect products are isomorphic.

## Counts

For a mask gcd G with f-multiplicity h_f, the rotation multiplicity is 2−h_f because the original odd shift has two cycles. At ℓ=15 the four optimal mask patterns from the [signed count](https://github.com/eliottcassidy2000/math/blob/93009655eca0289006424179b08ac77e411e9975/research/gauss-odd-clock-signed-optimal-mask-count.md) have different total isotypic dimensions at root orders (1,3,5,15):
     
    with antipode:   (2,2,4,8);
    without:         (0,0,0,16), (0,0,8,8), (0,4,4,8).
     
The antipodal pattern contributes both signs. Each other pattern contributes one sign (its two lifts merge). There are exactly **five** unmarked odd extensions.

If ℓ=2^m−1 is prime with odd prime m, put b=(ℓ−1)/(2m). Every reciprocal block has degree 2m and all optima have the antipode (for m=3,5,7 and in general m>2). Unit powers act on the b blocks by the regular cyclic action of F_ℓ^×/⟨2,−1⟩. The mask exponents on those blocks are ternary words summing to b, so the optimal types, per sign, are necklaces with that digit sum, not all central-trinomial words. With T_j=[z^j](1+z+z²)^j their number is
     
    (1/b) Σ_(d|b) φ(d) T_(b/d).
     
A rotation of order d fixes d repeated copies of a shorter word, proving this Burnside expression. With both signs the counts are **2, 6, 702** at ℓ=7,31,127. For 127 there are b=9 blocks, so each sign has (3139+2·7+6·1)/9=351 types. The group orientation erased here is a unit-power relabeling, not arbitrary permutation of the nine factors.

## Historical transfers

- [Prime-cell Burnside counts](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/session51_structural_errors_relational_packets_20261024/cyclic-cell-decoder/sources/1-PRIME_CELL_BURNSIDE_FORMULAS.md): use the actual action on the fibre; replacing arbitrary matching permutations by affine ones changes counts. Here the acting group really is the cyclic unit quotient on reciprocal factors, not a larger symmetric group.
- [Cubic covers of tournament twins](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/cubic_ogg_cycle_ports_20261130/TOURNAMENTS.md): equal base spectral data can hide a genuine action visible only after lifting. Here the plain extraspecial group forgets the odd rotation, whereas the odd semidirect extension detects its isotypic data.
- [Petersen–Ogg–Platonic arithmetic synthesis](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/nim39_fraction_dynamics_20261210/SYNTHESIS.md): a binary norm circle and a count of geometric cells encode different observations. Here the norm construction is used for Hermitian uniqueness, not as evidence for the necklace count or for any Fermat-prime statement.
