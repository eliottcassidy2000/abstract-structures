# A nonzero first cohomology can make the next matrix-register group complete

This abstracts the [last step of the nine-point tournament tower](https://github.com/eliottcassidy2000/math/blob/79f76ae26df9bac00b10e3b92c2bf5b4dd62f6c4/research/gauss-ternary-wreath-first-complete-ninth-rung.md). The new cocycles at one step can eliminate *all* non-inner automorphisms at the next. The effect is not a dimension count: it needs the nonsplit module structure.

## The criterion

Let L be a finite nonabelian simple group and V a nontrivial absolutely irreducible F₂ L-module. Assume the only automorphisms of L preserving the isomorphism class of V are inner. Let d≥3, D=GL_d(F₂), and U its natural module. Suppose D is simple and its automorphisms preserving U are inner. Put A=V^d⋊L. Define C=Z¹(L,V) with action by conjugation on the cocycle arguments and on its values. Write r=dim H¹(L,V).

Then
```
Aut(A) = (C⊗U) ⋊ (L×D).
```
If r>0, this group is **complete**, and A is not complete. If r=0 and L and D are nonisomorphic, the same completeness conclusion holds. If r=0, L=D and V is natural, the two tensor factors *can* swap, so this criterion identifies why that symmetric case does not complete at this step.

In particular, for **every d≥3**, the group (F₂³)^d⋊GL₃(F₂) is centerless, not complete, and has a complete ordinary automorphism group of order 2^(4d)·168·|GL_d(F₂)|. The standard natural module has dim H¹=1, as in the [two-generator exact replay](https://github.com/eliottcassidy2000/math/blob/79f76ae26df9bac00b10e3b92c2bf5b4dd62f6c4/research/gauss-ternary-wreath-first-complete-ninth-rung.md#replaying-the-two-extra-linear-checks).

## Proof

The largest normal 2-group of A is V^d. The quotient L is simple, and its permitted automorphisms are exactly inner by the hypothesis on V. Automorphisms over the identity of the quotient are a commuting module basis change GL_d(F₂) and an arbitrary cocycle, giving the displayed semidirect product. Since A is centerless and the multiplicity basis change provides a genuine outer automorphism when d≥3, this is a strict step.

There is an exact sequence 0→V→C→F₂^r→0. The inclusion is the coboundaries; taking the quotient by coboundaries makes the L action trivial. In fact C has no L-fixed vector. Indeed the action of g on d changes d by the coboundary of d(g), so a fixed d would take all its values in V^L=0. The socle of C is precisely V: any other simple submodule would have to inject into the trivial quotient, contradicting C^L=0. Consequently End_L(C)=F₂. Restriction to V is scalar by absolute irreducibility; anything zero on V would factor through a trivial module into C, hence be zero.

Now let N=(C⊗U)⋊(L×D), whose normal 2-core is C⊗U. Neither simple quotient factor can dualize or take any other outer automorphism preserving this module: on the L side the unique nontrivial composition type is V, and on the D side it is U. When L≅D and r>0, an interchange is ruled out by the trivial composition factors: restriction to the L side has rd such factors, while restriction to the D side has none. This comparison needs the retained two sides, not just a total dimension or the tensor rank. Also End_{L×D}(C⊗U)=F₂ by the product action and the two endomorphism calculations, so there is no residual module-basis automorphism.

Finally H¹(L×D,C⊗U)=0. Restriction of a cocycle to D has class in C⊗H¹(D,U) fixed by L, hence zero. Subtract a coboundary so the cocycle vanishes on D. Its remaining values on L must then be fixed by D, but (C⊗U)^D=0. Thus every automorphism of N is inner, and N has trivial center because its simple quotient product is centerless and its module has no invariant vector. In the exceptional r=0 equal-natural case the two quotient factors and the two equal-natural tensor legs exhibit a noninner interchange directly.

The surviving resource is therefore the *trivial quotient on exactly one side of a nonsplit extension*, not a larger set of basis labels. After adding it, an apparent extra degree of freedom becomes an intrinsic way to tell the two sides apart.
