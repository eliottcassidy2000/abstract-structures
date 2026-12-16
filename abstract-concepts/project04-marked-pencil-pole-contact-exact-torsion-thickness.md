# Pole contact measures exact torsion in a marked canonical pencil

The [two-degree specialization test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/118a91267c72ce2e73f010c20c97c09cca143668/sources/project04-marked-canonical-pencil-two-degree-specialization.md) detects two jumps in the genus-two example over Z_7. Here the defects at *all* precisions are computed, together with the precise failure of the integral pencil bank to be free.

## Contact law

Let X/R be a smooth proper geometrically connected curve over a DVR, genus at least two, and let P_0,P be distinct sections on the generic fiber that meet in the special fiber. Let d be the intersection ideal P^*O_X(−P_0) inside R and write d=(π^N). Set L=O_X(P_0−P). Then
```
H¹(X,L)_tors          ≅ R/(π^N),
H¹(X,ω⊗L)_tors        ≅ R/(π^N).
```
Consequently for both F=L and F=ω⊗L, the cokernel of
```
H⁰(X,F)/π^a → H⁰(X mod π^a,F mod π^a)
```
is cyclic of length min(a,N), for every a≥1. In particular fiber dimensions alone cannot distinguish any two positive contact orders.

For the first formula use the evaluation sequence from O(P_0) to O(P_0)|_P. Its kernel is L. A section of O(P_0) is constant on the generic fiber by the degree-one obstruction, and the constants that extend are R (evaluate along a section away from P_0, or use the vertical valuation). Thus the image is exactly d times the target line. Also H¹(O(P_0)) is torsion-free: reduction of H⁰ is onto the special H⁰, which has just the constant section, so the uniformizer exact sequence has no π-torsion in H¹. The long exact sequence now says that the torsion of H¹(L) is exactly the evaluation cokernel R/d.

For the second use ω(P_0) instead. All its global sections come from ω: on the generic fiber this follows from Riemann–Roch and the inclusion (the dimensions are both g), and the quotient sheaf ω(P_0)/ω is a line on P_0, torsion-free as an R-module. The evaluation image is again d times the target line, since ω is generated at P on the special fiber and its sections lift (unmarked canonical base change). H¹(ω(P_0))=0 by fiber Serre duality and Nakayama; relative dimension one gives vanishing of the next cohomology. Finally the sequence for multiplication by π^a identifies the base-change cokernel with H¹(F)[π^a]. These are ordinary coherent cohomology sequences; see the [Stacks Project treatment of coherent base change](https://github.com/stacks/stacks-project/blob/master/coherent.tex).

## Exact pencil-generator torsion in genus two

Assume g=2 and B is a relative effective divisor with O(qK−B)=L, and choose an integral basepoint-free canonical pencil s,t. Write M_m=H⁰(mK−B), M=⊕M_m. The quotient Q=M/(s,t)M has just the following nonzero grades:
```
grade       q+1        q+2        q+3
Q_m         R          R          R/(π^N).
```
Below q all sections vanish, and at q they vanish since L has no generic sections. The grade q+1 is free rank one and untouched by pencil products. In grade q+2, the target is free of rank three and the two products of a generator of M_(q+1) with s,t stay independent after reduction: the reduction of that generator is nonzero by left injectivity of the uniformizer sequence, and the special pencil sections are independent. The quotient is free rank one. In degree q+3 the exact pencil sequence gives Q_(q+3) ≅ H¹(ω⊗L), since H¹(ω²⊗L)=0. The contact computation for ω⊗L showed that this whole group is R/(π^N). At higher degrees the H¹ term on the left also vanishes. Thus one entirely torsion generator slot, invisible to the generic rank, records the actual contact order. The special-fiber pencil quotient itself is **not** obtained by reducing this integral Q when sections fail base change.

## Every thickness occurs on the same curve, with actual poles

On y²=x⁵−x+1 over Z_7 let P_0=(0,1), P_0^−=(0,−1), d_0=7^N, and P=(d_0,y_P) with y_P≡1 mod 7 given by Hensel. The reduction is smooth: polynomial Euclidean remainders modulo 7 are 2x+1 and 5. Near P_0, x is a local section parameter since 2y is a unit, so the intersection ideal is exactly (7^N). The function
```
x² + (y+y_P)/(x−d_0) + (y−1)/x
```
has pole divisor B=P+P_0^−+4∞ on both fibers. Generically the two finite poles are distinct; on reduction the two fractions sum to 2y/x, retaining both poles. At infinity x² has order four and each fraction has pole order three. The divisor of x(dx/y)^3 is P_0+P_0^−+4∞, so q=3. This produces identical generic and special dimension profiles for every N≥1, but a different cyclic torsion length at each N. The genus-two pencil dx/y, x dx/y is basepoint-free on both fibers.

## Three independent archive comparisons

- [CM norm clock at 19](https://github.com/eliottcassidy2000/math/blob/85d270ea440e2d8d7468e5613494acd68673e83d/05-knowledge/results/ramanujan_pell_divisor_frontier_20261207/CM19.md): the old norm drops an order from 24 to 4. Here the field/rank comparison likewise drops information, but its missing invariant is additive and measured exactly by a contact ideal; the operation is not a norm.
- [Ferrers Hall–Smith walker](https://github.com/eliottcassidy2000/math/blob/85d270ea440e2d8d7468e5613494acd68673e83d/05-knowledge/results/tournament_ferrers_hall_smith_catalan_and_ramp_walk_20261210.md): a count of invariant factors is coarser than their divisibility. Here retaining the single torsion slot without its exponent loses the precise number of congruence levels; the truncated lengths min(a,N) recover that exponent.
- [Three-peg Hanoi state graph](https://github.com/eliottcassidy2000/math/blob/85d270ea440e2d8d7468e5613494acd68673e83d/05-knowledge/results/two_three_wheels_synthesis_20261116/LIST.md): a visible corner label alone does not name the first scale at which two histories differ. Iterating the residue read is the exact analogous experiment here: the sections agree through π^N, then separate modulo π^(N+1). No recursion on the curve or connection to Hanoi path enumeration is claimed.

This is an integral DVR calculation for Project 04's geometric model, not a construction of global Frobenius comparisons or an absolute shtuka.
