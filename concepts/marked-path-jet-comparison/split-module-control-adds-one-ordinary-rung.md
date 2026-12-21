# A split module adds exactly one rung in a family of binary towers

[The nine-point split control](https://github.com/eliottcassidy2000/math/blob/b89e25799f3e386f6d12331be16aca8fcb723067/research/littlewood-ternary-ninth-rung-split-module-control.md) preserves dimension and composition factors but changes the first complete rung. Here is a uniform structural version with arbitrarily many trivial summands.

Let L,B be nonabelian finite simple, with nontrivial absolutely irreducible binary modules W,U respectively. Assume only inner automorphisms of each group preserve its stated module. Suppose H¹(B,U)≠0. Take d≥3, D=GL_d(F₂) simple, and assume only inner automorphisms of D preserve its natural module R=F₂^d. Write C=Z¹(B,U), and let T=F₂^d stand for a trivial module before D acts. Define
```
A = ((W⊗U) ⊕ (T⊗U)) ⋊ (L×B).
```
The L action on the second summand is trivial. This group is centerless but not complete, and its first automorphism group is complete:
```
Aut(A) = ((W⊗U) ⊕ (R⊗C)) ⋊ (L×B×D).
```
In the last expression L acts only on W, D only on R, and B acts on U and C. In particular this is not just the separate identical-leg permutation case.

## Computing the first step

The 2-core is the displayed module. The quotient factors cannot be swapped, even if L≅B: its B-invariant space is zero, but the L-invariant space is T⊗U. Any quotient lift acts by inner automorphisms because the retained nontrivial composition types are W on the L side and U on the B side. The module centralizer is GL(T): the two summands cannot mix (one has no L-invariants or L-coinvariants, and the other is L-trivial). On W⊗U the 1-cocycles are coboundaries by the two-factor restriction argument. On T⊗U they are T⊗Z¹(B,U), since L acts trivially there and L is perfect. This proves the group formula. It is a strict step since GL(T) changes the multiplicity basis and is outer in A.

## Why the resulting group is complete

Put N=(W⊗U)⊕(R⊗C). Its quotient simple factors can be identified **from N**. B is the only factor with zero fixed space: C^B=0 because an invariant cocycle has all its values in U^B. Each of L and D fixes the other summand. These latter factors are nevertheless distinguishable, even when they are abstractly isomorphic. As B-modules, [L,N]=W⊗U is semisimple while [D,N]=R⊗C is not. Indeed 0→U→C→H¹(B,U)→0 has nonzero trivial quotient and no fixed lift; summing copies cannot turn a nonsplit module into a semisimple one. Thus the factor permutation disappears. The unique nontrivial simple types on L,B,D are W,U,R respectively, so each surviving quotient automorphism is inner.

Each summand has just scalar commuting endomorphisms. For C, restriction to its simple socle U is injective on commuting endomorphisms because any difference would factor through a trivial module into C^B=0. There is no mixing: L acts nontrivially on the first term and trivially on the second. Finally H¹ on the new module is zero. For W⊗U use restriction to B and invariance under L. For R⊗C use restriction to B and invariance under D: the cohomology of B on R⊗C is R⊗H¹(B,C), which has no D-invariants. After subtracting coboundaries, the remaining factors take values in B-fixed spaces, which are zero. Any initially trivial extra factor has no maps to the additive module by perfection. Thus all ordinary automorphisms are inner, with trivial center.

This gives a family of split-vs-nonsplit controls: under the same simple-side hypotheses the nonsplit version omits a separate side of basis changes; the split version pays for a full GL_d before the asymmetry is made intrinsic. The original control with one trivial bit uses the additional low-dimensional vanishing in its linked calculation, rather than the d≥3 multiplicity argument here.
