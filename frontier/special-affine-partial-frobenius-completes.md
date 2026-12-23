# Removing any Frobenius steps collapses the additive tower

Let q=2^f with f≥2, s|f, r=2^s, V=F_q², S=SL₂(q), and σ the square Frobenius. Consider the seed V⋊(S⋊〈σ^s〉). For s=1 the [full-Frobenius additive countdown](https://github.com/eliottcassidy2000/math/commit/ad5d6b94460bd629f0a3bdda9535cae4e9c3b0f6) applies. For every s>1 the seed instead completes in **one** ordinary automorphism step:
```
Aut(seed) = (V ⊕ F_r δ) ⋊ N_r,
N_r = {P∈GL₂(q): det P∈F_r*} ⋊ 〈σ〉.
```
The inner index is r(r−1)s. Here δ is the quadratic cocycle in the source and the indicated action on W=V⊕F_q δ is the actual conjugation action on cocycles of S. This covers even s=f (no field Frobenius in the initial group).

## Ordinary first step
The source's cocycle calculation gives W=Z¹(S,V) and W^S=0. In particular the additive group V is the 2-core of the seed: the faithful complement has no normal 2-subgroup, by its irreducible action on V over F₂ and the fixed-vector orbit count. The stable derived subgroup of the complement is S, perfect by its elementary transvections. Its commutant is F_q; hence its normalizer on V is semilinear. A semilinear element Pσ^j normalizes S⋊〈σ^s〉 exactly when det(P)/σ^s(det(P))=1, i.e. P has determinant in F_r*. This identifies the normalizer N_r with full σ, regardless of the initial s.

Every cocycle on the complement agrees on S with the ambient coboundary of a unique w∈W. After subtracting that coboundary, it vanishes on all of the complement because its other values are fixed by normal S, and W^S=0. Such ambient coboundaries lie in V on σ^s iff the δ coefficient belongs to F_r. Thus the actual automorphism group (cocycle group semidirect normalizer) is the one displayed above; inner embeddings use the same named w and complement action.

## No second step
The action of Pσ^j on W/V is c↦√det(P)·σ^j(c). For a linear P it suffices to take diag(d,1), since S acts trivially on W/V. Conjugating the upper transvection T_a gives T_(a/d), and the cocycle value transforms from √(a/d)e₁ to √d√a e₁, proving the factor. Frobenius is entrywise, so the formula follows. In particular N_r preserves W_r=V⊕F_rδ.

In W_r⋊N_r the translation part W_r is again the 2-core by faithfulness and irreducibility on V. Intrinsically V=[S,W_r], and S is the stable derived subgroup of N_r. Any action normalizer must therefore restrict on V to a semilinear map normalizing N_r. Because N_r contains σ, the determinant ratio for σ is det(P)^(-1), which must belong to F_r*, so the restriction lies in N_r itself. After composing with its ambient action, the normalizer is the identity on V, hence centralizes N_r by faithfulness on V. The split torus of S fixes precisely F_rδ, and commuting an upper transvection forces the identity there too. So the action normalizer is exactly N_r.

For a cocycle into W_r, its restriction to S lies in V because S is perfect and acts trivially on W_r/V; as above it is the ambient coboundary of w=(v,c), uniquely. To stay in W_r its δ coefficient difference must lie in F_r for every element of N_r. Since r>2 choose a linear element with √det(P)∈F_r* different from 1. Then (√det(P)−1)c∈F_r forces c∈F_r. Conversely such c works. Thus every cocycle is inner, and the action normalizer adds no automorphisms. The group is centerless because the complement acts faithfully and W_r^S=0, so it is complete.

Example: q=16, s=2. The seed has order 2,088,960 and the complete target has order 50,135,040. The index 24 is independent of the field degree once its fixed-field size and divisor s are prescribed.

Archive comparisons: the [five-line hinge](../abstract-concepts/affine-frobenius-five-line-hinge.md) detects the marked semilinear action, the [commutator return depth](../abstract-concepts/automorphism-abelian-return-commutator-depth.md) explains why the perfect core is the invariant, and the [intermediate full-linear theorem](./affine-towers-intermediate-frobenius-low-dimension.md) illustrates the same scalar obstruction with a different determinant group. This identifies a sharp switch in an ordinary finite tower, not a halting reduction.
