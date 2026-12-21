# When a binary matrix-register automorphism tower stops

The [ninth-rung tournament proof](https://github.com/eliottcassidy2000/abstract-structures/blob/88846c74a9b7a40044f651f23455c37d88e6dc9e/concepts/marked-path-jet-comparison/ternary-tournament-first-complete-rung-nine.md) isolates a factor that makes a solvable general experiment. For n,m≥3, let Vₙ,Vₘ be the natural modules of Aₙ=GLₙ(2), Aₘ=GLₘ(2), and let Dₙ,ₘ=(Vₙ⊗Vₘ)⋊Aₙ where only the first side acts. Count Dₙ,ₘ as rung zero. Its first complete rung is:

- **One** if n≠m, or if n=m=3.
- **Two** if n=m≥4.

This is about these binary matrix groups, not every finite group or every tournament.

### The one exceptional natural cocycle

Let z be a 1-cocycle, and tᵢⱼ=I+Eᵢⱼ. Since tᵢⱼ²=1, coordinate j of z(tᵢⱼ) vanishes. For l not in {i,j} and n≥4 choose k outside {i,j,l}. The commuting relation of tᵢⱼ and tₖₗ implies z(tᵢⱼ)ₗeₖ=z(tₖₗ)ⱼeᵢ, so coordinate l vanishes as well. Write z(tᵢⱼ)=cᵢⱼeᵢ. For three distinct indices, the cocycle identity on [tᵢⱼ,tⱼₖ]=tᵢₖ gives cᵢₖ=cⱼₖ. Thus cᵢₖ only depends on k and z is the coboundary of that coordinate vector (transvections generate Aₙ).

Let Uₙ=Z¹(Aₙ,Vₙ), acted on by conjugation on cocycles. Hence Uₙ=Vₙ for n≥4. The [168-element replay](https://github.com/eliottcassidy2000/abstract-structures/blob/88846c74a9b7a40044f651f23455c37d88e6dc9e/concepts/marked-path-jet-comparison/ternary-tournament-first-complete-rung-nine.md#replays) gives the one exception U₃ of dimension four, a nonsplit extension of a trivial line by V₃. Indeed its fixed space is zero: conjugating z by g changes it by the coboundary of z(g), and V₃ has no fixed vector. The induced action on the quotient is trivial. The same argument gives Uₙ with no fixed vectors for every n, and End(Uₙ) commuting with Aₙ consists of scalars (in dimension three, restrict to [A₃,U₃]=V₃ and use the absence of invariants).

### Automorphisms and the extra swap

The first automorphism group is L=(Uₙ⊗Vₘ)⋊(Aₙ×Aₘ). Indeed the largest normal 2-group is the visible module and the only possible outer symmetry of Aₙ is inverse transpose, by [Dieudonné’s classification](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-16/issue-2/The-automorphisms-of-certain-subgroups-of-PGL_nV/10.1215/ijm/1256052289.pdf). It does not carry Vₙ to an equivalent module: the subgroup of transvections with common image line has fixed-space dimensions one and n−1 on the natural and dual modules respectively. In Dₙ,ₘ the module basis-change group commuting with Aₙ is Aₘ; it is already outer, so rung zero cannot be complete. The kernel of crossed homomorphisms gives Uₙ⊗Vₘ.

For L, again dualities cannot lift, detected on the natural nontrivial composition factors for each restriction. A swap is possible only for isomorphic quotient factors, so n=m (orders grow strictly). At n=m=3 a swap is blocked by the three trivial composition factors on the U₃ side and none on the V₃ side. For n=m≥4 the swap really exists, using the tensor flip. Its order is two and it is not inner since it permutes the two quotient factors. All equivariant module automorphisms are identity because the intertwiner space is the tensor product of the two scalar intertwiner spaces.

Crossed homomorphisms on Aₙ×Aₘ are all coboundaries: restrict to Aₙ and use that the restricted class lives in (H¹(Aₙ,Uₙ)⊗Vₘ)^{Aₘ}=0. After subtracting a coboundary the other factor must take values in the Aₙ-invariant subspace, again zero. This uses the cocycle identity to see that the restriction class is invariant under the commuting factor. Thus L is complete in the non-swap cases.

In the swap case Aut L=(Vₙ⊗Vₙ)⋊T, with T=(Aₙ×Aₙ)⋊⟨swap⟩. To check completeness, the derived subgroup T' = Aₙ×Aₙ is characteristic and has trivial centralizer. Any automorphism of T restricts there to inners, a possible swap, and possible dualities. Module compatibility excludes both dualities, and inners of T already implement the swap. Once the restriction is identity the whole quotient automorphism is identity by the centralizer condition. Restriction also kills all cocycles up to a coboundary, by the preceding product calculation followed by the absence of T'-invariants. The equivariant maps remain scalar, and the center is trivial. So the second rung is complete exactly as claimed.

### Comparisons drawn from the archive

The [Petersen deletion register](https://github.com/eliottcassidy2000/math/blob/7f70af3fbb5d1bfddbe1d57d7e0593b9c139bfb0/research/gauss-nine-clock-petersen-torsion-deletion-code.md) distinguishes a local symmetry from one respecting every named restriction; here the decisive tests are the two quotient-factor restrictions. [Rule 30's nested odd tournament frames](https://github.com/eliottcassidy2000/math/commit/741fa64) distinguish a layer encoding from its coherent lift; here exact transvection relations force compatible layer choices. The [Mondrian Pell direction test](https://github.com/eliottcassidy2000/math/blob/7f70af3fbb5d1bfddbe1d57d7e0593b9c139bfb0/research/mondrian-pell-minimum-gap-all-four-59-adic-addresses.md) is a third analogy: inspect the two directions separately before assuming reflection symmetry. None of these analogies is a reduction of conjectures.
