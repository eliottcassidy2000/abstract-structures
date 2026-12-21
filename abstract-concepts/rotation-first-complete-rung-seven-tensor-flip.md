# First complete at rung seven on the short edge of the rotation family

Take the minimal-field perfect-rotation seed G=G_(T,e), p≥5, **T=e≥3**. Number G as rung zero. The first complete group is **Aut^7(G)**. This is not just the centerlessness test: the first centerless group is rung five, and there are two proper inclusions of centerless groups after that. The adjacent e=3,T=4 tall borderline is a different branch; its first centerless rung is six by [Euler's determinant/shear proof](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/research/euler-shortest-tall-borderline-sixth-centerless.md). The argument below does not give its first complete rung.

## Reduce the exact fourth group

Let s=e−1. The [fourth-rung phase calculation](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/research/euler-fourth-rotation-carry-sharp-phase-boundary.md) gives G_4=L×C, with C=F_p^3 and L=J×AGL₂(Z/p^s). The [completeness and direct-factor calculation](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/research/automorphism-tower-perfect-rotation-fifth-center-exact-borderline.md) shows that both factors in L are complete and directly indecomposable. It also computes (L_ab)_p=C_(p^s)²×C_(p^(s−1)). Hence S=Hom(L_ab,F_p) has dimension three. Writing V=C and W=V⊗S, the split product automorphism calculation gives
```
G_5 = L × (W ⋊ K_0),
K_0 = GL(V)⊗1.
```
Indeed all off-diagonal maps from C to L are forbidden by Z(L)=1, and the remaining shears are exactly Hom(L_ab,C). The complete factor L acts trivially on the shears since its automorphisms are inner. Rungs 0–4 have nontrivial center by the known center calculations.

## Two strict normalizers, then equality

Set
```
K_1 = {g⊗h : g∈GL(V), h∈GL(S)}.
K_2 = <K_1, τ>, where τ swaps the two 3-dimensional factors
      using any fixed identification V≅S.
```
Then N_GL(W)(K_0)=K_1, N_GL(W)(K_1)=K_2, and N_GL(W)(K_2)=K_2.

* For K_0, its matrix algebra span is End(V)⊗1; elementary matrices generate that algebra. A normalizer induces a field-linear automorphism of this full matrix algebra, which is inner (choose a basis adapted to the images of its matrix units). After removing this inner action it lies in the commutant 1⊗GL(S). The converse is immediate.
* The last perfect derived subgroup of both K_1 and K_2 is the image of SL(V)×SL(S): it is perfect, and the quotient is solvable (determinant coordinates, and possibly a factor exchange). Modulo its center it has exactly two simple PSL₃(F_p) factors. Any linear normalizer thus permutes the two factors, and therefore the two embedded SL groups obtained by taking the derived groups of their preimages. Their matrix algebra spans are precisely End(V)⊗1 and 1⊗End(S), again by the elementary matrices. After the optional flip, a normalizer preserves the first algebra and belongs to K_1 by the matrix-unit argument. Conversely the independent tensor actions and the flip normalize both K_1 and K_2.

Both inclusions are strict: 1⊗GL(S) contains nonscalars, and τ exchanges distinct matrix algebras that K_1 preserves separately.

## Why this really is ordinary Aut

For each K_i, O_p(K_i)=1: this is immediate for GL₃(F_p) from its simple projective derived subgroup and the prime-to-p determinant and scalar quotients. For K_1 use the projection onto PGL₃(F_p)×PGL₃(F_p) with prime-to-p scalar kernel, and for K_2 intersect the index-two subgroup K_1 (p odd). Hence W is the characteristic largest normal p-subgroup of W⋊K_i. Restriction of any automorphism to W normalizes K_i, because the action of the quotient is faithful. Conversely any linear normalizer extends. Once the restriction is adjusted to the identity, the remaining automorphism is a crossed homomorphism K_i→W, necessarily an inner translation: the central scalar −I gives 2d(g)=(1−g)d(−I). Consequently
```
Aut(W ⋊ K_i) = W ⋊ N_GL(W)(K_i).
```
These affine groups are centerless. They are directly indecomposable: W is self-centralizing and every nontrivial normal subgroup intersects W. For K_1,K_2 the tensor action on W is irreducible (the linear span generates End(W)), so every such subgroup contains W. For K_0 every nonzero K_0-invariant subspace of W is V⊗S' for some S'⊂S; if two proper direct factors existed their kernels on W would separately centralize the other nonzero subspace, but the action of K_0 on any nonzero V⊗S' is faithful. Both factors would then lie in W, impossible. The three affine groups are unlike either factor of L: their sole possible nonabelian simple composition factor is PSL₃(F_p), which they do have, unlike AGL₂(Z/p^s) and unlike J (whose large simple socle constituents are PSL_(p^e)(q), and whose outer quotient is solvable).

For centerless products of pairwise nonisomorphic directly indecomposable factors automorphisms preserve each factor: the projections of alternative commuting direct factors give direct decompositions of the original factors, since intersections are central. Thus the L factor does not mix with the affine factors at any step. We obtain G_6=L×(W⋊K_1) and G_7=L×(W⋊K_2). Both proper enlargements and the final equality are actual ordinary automorphism steps, proving the first complete rung is seven.

## Three archive bridges

The [Platonic f/g handoff](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/05-knowledge/results/f_g_tournament_platonic_three_to_five_20261208.md) distinguishes merging two shores from losing their names: rung six now acts on *both* shores, but still cannot exchange them. The [rank-one precision tetrahedron](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/05-knowledge/results/fermat_recursive_operation_tetrahedron_precision_20261211.md) keeps marked outer-product coordinates: here decomposable tensors form the two named families of linear directions, and their exchange is an actual new automorphism. The [harmonic Segre box](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/05-knowledge/results/rational_cycles_paley7_converse6_20261207/SPHERE-TETRAHEDRON.md) provides the projective analogy for the two tensor rulings; the proof uses the characteristic perfect subgroup, not just the projective analogy.
