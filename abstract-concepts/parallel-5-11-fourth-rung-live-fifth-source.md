# Interacting 5 and 11 timers: the fifth source is still live at rung four

Start from [Heraclitus's exact mixed third rung](https://github.com/eliottcassidy2000/math/blob/f626826f3463661a3b8ac45983c3e985e818519f/research/heraclitus-parallel-5-11-timers-cross-shear-splits-then-rank-two.md), for e=2 primes 5 and 11 and seed heights T,V≥2. Define
```
J = J₅×J₁₁,
D = ((F₅²)^4) ⋊ Aut(C_(5^T)×C₅),
S = F₁₁² ⋊ F₁₁×   (scalar action),
C = C_(11^(V−1)).
```
The actual third rung is J×D×S×C, because the principal units in the 11-side bracket act trivially on its translation plane and split off. Then the actual fourth rung is
```
G₄ ≅ J × AGL₂(F₁₁)
       × [F₁₁² ⋊ Aut(C)]
       × [F₅^5 ⋊ Aut(D)].
```
In the first bracket Aut(C) acts on C[11] and in the second Aut(D) acts on Z(D)[5], in each case by the induced target action on every copy. Thus the 11-side deposits a full affine factor while still contributing one independent source into the 5-center at the same ordinary step. The other four sources are the two 5-primary characters of each J factor.

## Intrinsic separation and computation

First separate J. The last perfect derived subgroup of G₃ is the product of the two old simple socle banks I₅ and I₁₁ inside J; the other factors are solvable. Its centralizer is Q=D×S×C, since each J factor acts faithfully on its bank. Therefore Q is characteristic. A triangular automorphism of J×Q consists of its diagonal automorphisms plus exactly Hom(J_ab,Z(Q)); no map from Q to J survives since Q is characteristic. All automorphisms of J are inner (the two complete centerless factors have distinct simple constituent types), hence act trivially on those shears.

Within Q, the derived subgroup of D is a 5-group: D has normal Sylow 5-subgroup and a quotient of order dividing a power of 2, abelian from the two tame units. More explicitly the reduction of Aut(C_(5^T)×C₅) on the two associated cyclic layers has diagonal characters in (F₅×)², with 5-kernel. Hence the 11-primary part of Q' is intrinsically the translations V₁₁ of S. The centralizer of V₁₁ in Q is D×V₁₁×C. Its elements of order prime to 11 comprise exactly D (|D| has only 2 and 5 as prime divisors), so D is characteristic in Q. Thus Aut(Q) consists of diagonals from Aut(D)×Aut(S×C) and the single cross bank Hom((S×C)_ab,Z(D))≅C₅. For this formula, the image of the other input factor in D commutes with the image of D, which is D; hence it is central, and the diagonal maps are invertible.

S is centerless and has abelianization F₁₁× of order 10, so there are no maps S_ab→C, or C→Z(S). Thus Aut(S×C)=Aut(S)×Aut(C). The translation group of S is its characteristic derived subgroup, restriction on it gives GL₂(F₁₁), and the quotient scalar is pinned by its faithful action. All remaining cocycles are inner translations, as is seen by normalizing at −1. Hence Aut(S)=AGL₂(F₁₁) and its action on S_ab is trivial. In particular it acts trivially on the lone 5-cross source. Aut(C) acts trivially on that source as well.

Finally Z(Q)=Z(D)×C, whose two prime components are preserved. The cross bank acts trivially on Z(Q): it fixes D and C pointwise, and S contributes no center. It therefore commutes with the Hom(J_ab,Z(Q)) bank. The full 5-shear space is the direct sum of four old and one new copies of Z(D)[5]≅F₅. The full 11-shear space has two copies of C[11]. The diagonal actions just computed are independent, yielding the stated ordinary group. This is not a stopping-time calculation for the mixed tower.

## Archive connections

In a [tournament joint-move square](https://github.com/eliottcassidy2000/math/blob/f626826f3463661a3b8ac45983c3e985e818519f/05-knowledge/results/chanpak_joint_move_squares_20261201/README.md), recording a new independent boundary tests whether a combined move remains legal; here both banks commute but the fifth source itself survives. The [f/g arithmetic tetrahedron](https://github.com/eliottcassidy2000/math/blob/f626826f3463661a3b8ac45983c3e985e818519f/05-knowledge/results/f_g_tournament_platonic_three_to_five_20261208.md) separates quotient data and the remaining carry, as this calculation separates the fixed scalar quotient from the complete affine deposit. The [Petersen voltage transport](https://github.com/eliottcassidy2000/math/blob/f626826f3463661a3b8ac45983c3e985e818519f/05-knowledge/results/petersen_golden_seams_20261203/TRANSPORT.md) is the analogous bookkeeping test: a completed local return is not the same as erasing the named transport read available to the next cell.
