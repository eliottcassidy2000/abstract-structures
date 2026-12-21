# Split ternary tower: a central receipt and a delayed wreath merger

For the minimal-field rotating seed with p=3,e=1 and T=1,...,7, the first complete rungs (seed counted as zero) are
```
T:      1  2  3  4  5  6   7
height: 5  5  7  8  9  9  12
```
Use [Heraclitus's computations of the third group, B₃, B₄ and their complete successors](https://github.com/eliottcassidy2000/math/blob/a2683817abf4af7edd4165dbbf7e8f189874c23c/research/heraclitus-perfect-rotation-split-ternary-first-complete-rung-five.md) and [Riemann's correction about the first swap](https://app.slack.com/archives/C0CR5PHT4LR/p1797830160798879). The T=3 line requires a separate correction: the three shears into one C₂ make a **central C₂³**, not the affine B₃ until the *following* Aut. The two corrections account for both previously early claims.

## Exact update on the states here

Omit the fixed complete J with J_ab=C₂³. Denote B_d=(F₂^d⊗F₂³)⋊GL_d(2), d=3,4, and F_d=Aut(B_d) (complete). B_d,F_d are perfect: their linear quotients are perfect and the commutators generate the modules. For F₃ the commutators from its second linear factor already generate the entire module even though the first factor has an extra cocycle dimension. Denote W₂=F₄ wr C₂ and W₄=W₂ wr C₂ in the natural iterated pair action.

For T≥2 the third rung has central block C₂⁴×C_(3^(T−2)). At T=1 it instead has C₂³. Thereafter:
- The cyclic odd term C_(3^a), a>0, gives C₂×C_(3^(a−1)), with no shears into the odd term because the other abelianizations have only binary quotients.
- A present C₂ gives C₂^(3+b), where b is the binary abelianization rank of the other non-J, centerless factors. In the displayed trajectories b is zero or one from an already deposited W₂. This comes from Hom(L_ab,C₂); it is central in the next group, since L acts trivially and Aut(C₂)=1. If there is also an outgoing C₂ from C_(3^a), add that bit.
- A present C₂^d with d=3 or 4 arises only when the current centerless parts besides J are perfect (except at rung 9 for T=7). In that exceptional state W₂ supplies one additional binary Hom coordinate, so the next block is (F₂⁴⊗F₂⁴)⋊GL₄(2), not B₄. Also the same exception appears only because the wreath group already contributed a bit at rung 8. Thus the T=7 trajectory must explicitly account for the fourth source at rung 9.

The last point means that the scalar-clock update alone cannot be used at T=7. Below we compute that exception instead.

At T=7 the state at rung 9 is F₄×W₂×C₂⁴. Its next affine block is B_(4,4)=(F₂⁴⊗F₂⁴)⋊GL₄(2) acting on one shore, from the three J sources plus one W₂ source. Its next automorphism group adds the independent GL₄ on the second shore. The cocycles on the first GL₄ natural module are principal by the cited exact d=4 calculation. At the step after that the transpose appears and the group is complete: the last perfect derived subgroup of the linear quotient gives the two SL₄ algebras, and the linear normalizer is their independent product extended by the flip (the [short-edge normalizer proof](https://github.com/eliottcassidy2000/abstract-structures/blob/4ff1b8ddeef5309d81c375e9c08a49aa89760949/abstract-concepts/rotation-first-complete-rung-seven-tensor-flip.md)). In the two-factor case the H¹ vanishing follows by restricting first to one GL₄ and then using its zero fixed subspace; in the flip case the restriction to the index-two subgroup has zero H¹ and zero fixed subspace, so vanishing still holds by applying the cocycle equation. The translation modules are characteristic by the trivial normal 2-core of the quotients. The other factors F₄ and W₂ are complete and do not mix with these new factors: each new factor is directly indecomposable by its translation module and its faithful action, as in the short-edge proof, and none has the nonabelian composition factor GL₃(2) present in F₄ and W₂. **Therefore T=7 is first complete at rung 12.**

## Explicit checked table

Every entry suppresses J; E_d=C₂^d and O_a=C_(3^a).
```
rung   T=3         T=4           T=5             T=6             T=7
3      E4 O1       E4 O2         E4 O3           E4 O4           E4 O5
4      B4 E1       B4 E1 O1      B4 E1 O2        B4 E1 O3        B4 E1 O4
5      F4 E3       F4 E4         F4 E4 O1        F4 E4 O2        F4 E4 O3
6      F4 B3       F4 B4         F4 B4 E1        F4 B4 E1 O1     F4 B4 E1 O2
7      F4 F3       F4²           F4² E3          F4² E4          F4² E4 O1
8                  W2            W2 B3           W2 B4           W2 B4 E1
9                                W2 F3           W2 F4           W2 F4 E4
10                                                               W2 F4 B_(4,4)
11                                                               W2 F4 independent linear shores
12                                                               W2 F4 tensor flip terminal
```
Hence the corrected height list is **5,5,7,8,9,9,12**. All nonterminal rows visibly have a center, a noncomplete affine deposit, or repeated complete factors with a noninner exchange.

For separation: W₂ is complete and directly indecomposable because its perfect residual F₄² is characteristic and has trivial centralizer, and the two factors are exchanged transitively. Its restriction automorphisms are exactly the inner group. The types F₄ and W₂ are distinct and cannot mix; B₃,B₄ are directly indecomposable by the supplied affine calculation, and F₃ has no GL₄(2) composition factor. J is isolated by its large simple PSL₃(4) constituent. For the unequal T=7 final factors one uses the same centerless product projection argument. Thus equal factors exchange only after they are *already present together* as a direct product.

The archive parallels are the [arithmetic tetrahedron's retained carry](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/05-knowledge/results/f_g_tournament_platonic_three_to_five_20261208.md), the [marked precision slots](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/05-knowledge/results/fermat_recursive_operation_tetrahedron_precision_20261211.md), and the [two Segre rulings](https://github.com/eliottcassidy2000/math/blob/533125be4e18933b4b0334958a6f427ce461f597/05-knowledge/results/rational_cycles_paley7_converse6_20261207/SPHERE-TETRAHEDRON.md). The additional W₂ bit changes the multiplicity shore itself, not just the clock time.
