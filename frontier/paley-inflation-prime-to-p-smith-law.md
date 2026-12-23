# Prime-to-p Smith factors of Paley inflation

Let p≡3 mod 4 be prime, d=(p−1)/2, and H a loopless directed graph. Replace each vertex i by Paley(p), and each arc i→j by all p² arcs between its blocks. Let a_i be its outdegree in H. For every prime ℓ≠p the torsion of the outdegree Laplacian cokernel of the inflation has exact ℓ-primary group
```
tors(coker L(H))_ℓ   ⊕   direct sum over i of (Z / ℓ^{v_ℓ(M_i)} Z)^d,
M_i = p a_i(a_i+1) + (p+1)/4.
```
This is the complementary prime-to-p statement to the recent p-local inflation calculation. It applies without regularity or strong connectivity. For a strongly connected directed graph the torsion is its Laplacian critical group, using this convention.

## Proof

Over Z_ℓ, p is a unit, so each block splits into its constant line and its zero-sum lattice by the average projector. On the block-constant space the inflated Laplacian is pL(H). On each zero-sum block all outside all-ones maps vanish, leaving p a_i+L_P, with L_P the inner Paley Laplacian.

On the rational zero-sum space L_P satisfies L_P²−pL_P+p(p+1)I/4=0, with each root of multiplicity d, and the identity holds integrally on the lattice. One direct check writes the Paley adjacency as (J−I+C)/2, where C_{xy}=χ(y−x) and C²=J−pI: the latter follows by summing quadratic-character products at equal or distinct shifts, since χ(−1)=−1. The two conjugate roots then have equal multiplicity. The shifted operator p a_i+L_P has determinant (pM_i)^d. If ℓ does not divide M_i it is invertible. Otherwise the quadratic for L_P has the root −p a_i modulo ℓ and discriminant −p a unit, even at ℓ=2. By Hensel it splits into distinct Z_ℓ roots, so the difference-of-roots projectors split the lattice into free rank-d summands. The shifted operator is scalar on each: one scalar is a unit, the other has valuation v_ℓ(M_i) from their product. This proves the Smith claim.

## Iterating one tournament

At the s-th inflation, for a repeated Paley(p) tournament, the outer degrees are (p^(s−1)−1)/2. Then M_i=(p^(2s−1)+1)/4 for all i. These numbers are prime to p, and the complete prime-to-p group at depth r is
```
direct sum for s=1..r of
  (Z / ((p^(2s−1)+1)/4) Z)^(d p^(s−1)).
```
For p=3, the first three added orders are 1,7,61, so the depth-three board on 27 vertices has prime-to-3 group (Z/7)^3 ⊕ (Z/61)^9. For p=7 the first two orders are 2 and 86, so the depth-two board on 49 vertices has (Z/2)^3 ⊕ (Z/86)^21 away from 7. These are direct-sum cyclic orders, not a divisibility-ordered invariant-factor list.

Archive comparisons: the [Paley Schur ledger](https://github.com/eliottcassidy2000/math/blob/main/04-computation/lrc14_paley_schur_concavity_crux_angle6.py) uses the same distinguished constant mode; the [lexicographic fiber metric](https://github.com/eliottcassidy2000/math/blob/main/research/circulant-coprime-lexicographic-exact-metric-fiber-product.md) separates intra-block and outer data for a different invariant; the [augmentation lattice](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session35_dimensions_dualities_20261023/recursions/AUGMENTATION-LATTICE.md) is the exact integral object on the inner side. Here the split is legal precisely away from p.
