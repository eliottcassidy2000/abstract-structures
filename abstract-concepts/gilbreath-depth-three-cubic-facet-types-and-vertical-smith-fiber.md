# All-prime cubic facets of the depth-three fan and the exact vertical 3-versus-three fiber

This refines the [64 actual chambers](https://github.com/eliottcassidy2000/math/blob/56b1457156cce7de873a39a857b4143e68b21bec/research/ramanujan_gilbreath_depth_three_64_chambers_tournament_address_and_linear_defect.md) and agrees with [Shannon's corrected all-prime Hilbert dimensions](https://github.com/eliottcassidy2000/math/blob/8569bad4ddfbd38e59d760f159c8fe7ea7e4fa75/research/gilbreath_depth_three_all_prime_moment_closure_cubic_defect_20261214.md). The integral calculation is for one actual facet type, not every gluing of them.

## Exactly where cubic generators occur over Q

Let a,b,c∈{±1} be the signs of the consecutive increments. The last-fold midpoint wall has normal `(-a,a+2b,-2b-c,c)` in the four raw prime positions. Each of the eight orthants has two physical midpoint facets. Grouping coefficients up to overall sign and permutation:
- a=b=c: four facets total, weights (1,3) vs (1,3). After the weighted center is matched the rational ideal is (u²−v²,u³−v³), as in [the two-weight calculation](pascal-two-weight-collision-bad-special-fibers.md). The additional cubic ideal modulo the quadratic ideal is supported on one branch and contributes one dimension in each degree ≥3 locally.
- Exactly one of a,c differs from b: eight facets total, weights (3) vs (1,1,1). With the distinguished point translated to zero the equations are e₁=e₂=e₃=0 on three named offsets. Eliminating their sum gives the transverse ideal (u²+uv+v²,u³), a quadratic/cubic regular sequence. The additional cubic ideal contributes one dimension in degree three and two in every later degree locally.
- a=c=−b: four facets total, weights (1,1) vs (1,1). Here the quadratic completes the rational ideal.

Other physical facets have normals supported on a difference of two positions, a midpoint of three positions, or the comparison of the two *outer* increment magnitudes. These are respectively the same center, weights (2) vs (1,1), or (1,1) vs (1,1), so each needs at most a quadratic. Hence there are twelve cubic channels and no quartic generator on an individual rational facet. The additional endpoint values do not create new ray-return equations: on the eight 3-versus-three facets the quadratic is definite on the real transverse plane, hence nonzero on both rays. On the four 1:3 midpoint facets its zero ray is the equal-magnitude center. At that center, the neighboring first-vs-middle magnitude facet already has a nonzero quadratic evaluation (e.g. at raw (0,1,2,3)). Old quadratic jumps can correct those endpoint values independently in degrees ≥3. Adding the twelve local increments in degree three and the twenty in every later degree recovers the corrected Hilbert series, with first terms 1,34,158,378,658. This concerns the transverse rational section space.

## Exact integral fiber on the eight 3-versus-three facets

Fix one of those eight facets. The primitive normal matches one location of multiplicity three to three simple locations. The **actual jump is doubled**. Translate the triply marked location to zero using the common center, and put A=e₁, B=e₂, C=e₃ in the other three offsets. The [integral virtual-multiset theorem](https://github.com/eliottcassidy2000/math/blob/16f44f7a8105bae15ecd1733988075a3006ffb59/research/rule90_integral_virtual_multiset_lambda_overlap_20261214.md) says the ideal is determined by the nonconstant coefficients of (1+AT+BT²+CT³)². They give exactly
```
(2A, A²+2B, 2C, B², C²).
```
Indeed the third coefficient reduces to 2C modulo 2A, the fourth to B² modulo 2A, and the fifth is redundant. Before imposing 2A and 2C, use the monic relation A²=−2B and B²=C²=0 to obtain a free rank-eight basis A^i B^j C^k for i,j,k in {0,1}. Imposing 2A and 2C kills twice every monomial containing A or C; the only extra closure relation on the remaining basis is 4B=0 (multiply 2A by A). Thus the symmetric coefficient quotient has exact additive group
```
Z ⊕ Z/4 · B ⊕ (Z/2)^6.
```
The six bit classes are A, AB, C, AC, BC, ABC. The polynomial ring of the three named offsets is free of rank six over the elementary symmetric ring (e.g. monomials in two of the named offsets of exponents below 2 and 3, respectively). Thus the full transverse facet quotient has additive group **Z⁶ ⊕ (Z/4)⁶ ⊕ (Z/2)^36**; the common center is a free polynomial variable. In particular the odd special fibers retain length 6, but the fiber at 2 has length 48. This is an exact local Smith budget, not merely the radical or the cubic rank. Independent neighboring tuple constraints may subsequently kill or couple these modes, and no prime-wall bound follows.
