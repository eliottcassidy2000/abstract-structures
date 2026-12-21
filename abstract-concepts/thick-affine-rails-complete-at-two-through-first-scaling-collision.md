# Thick affine rails complete at ordinary rung two through thickness p

Let p≥5, R=Z[y]/(p,y)^n, A=R_add, and H=R^×⋊Aut_ring(R) on A by unit multiplication and substitution. [Euler computed](https://github.com/eliottcassidy2000/math/blob/f23ad8abc9fcefcd81a1e038dae018b7eef25e49/research/euler-thick-affine-rails-exact-second-index-all-thicknesses.md) the second ordinary rung as the product of the complete dyadic affine group and K=A⋊H. [Lagrange recovered translations when p>2n](https://github.com/eliottcassidy2000/math/blob/3ed683e4dca8026338222f95267b9ba0b21c33db/research/lagrange-thick-affine-exact-second-rung-and-characteristic-translations.md). Here A is characteristic in K for **all n≥3**, and K is complete for **3≤n≤p**. Together with [the separate n=2 calculation](https://github.com/eliottcassidy2000/math/blob/56c1fb204de551f02a5c5b4962f4f9f9335c27bf/research/shannon-thickness-two-affine-rail-exact-two-ordinary-aut-rungs.md), the first complete rung of the original tower is exactly 2 for 2≤n≤p.

## 1. Recovering the translations by a coprime action test

Reduce a unit coefficient and the y coefficient of a substitution modulo p. This gives H onto (F_p^×)^2; its kernel is a p-group by the unit and substitution counts. The same quotient on K has normal p-group kernel P=O_p(K). It splits by the two Teichmüller lifts (a,d), acting on A by z(y)↦a z(dy). Fix the scalar λ=(a,1) with a of order p−1. It centralizes H and [P,λ]=A, because a−1 is a unit.

Suppose a group automorphism sends λ to h. Since P is characteristic, [P,h] must be abelian of order |A|. The image of ⟨h⟩ in K/P has order p−1 because it meets the p-group P trivially. In the preimage of that cyclic subgroup the two complements are conjugate by Schur–Zassenhaus, so after conjugating we can write h=(a,d) in the displayed torus. If d≠1, the commutator with multiplication by 1+y gives a unit multiplier of the form (1+dy)/(1+y), or the corresponding inverse or d^−1 version according to commutator convention. Its first y coefficient is nonzero mod p. Also at least one of a and ad is nontrivial mod p, so [A,h] contains a unit multiple of 1 or y. The indicated multiplier acts nontrivially on that vector: y and y² are nonzero when n≥3. Thus [P,h] would be nonabelian, a contradiction. So d=1 and [P,h]=A, proving A characteristic. No restriction on how large n is was needed.

## 2. The linear normalizer through the first weight collision

Take g∈N_Aut(A)(H). Its image g(1) must be an additive element of order p^n, hence a unit (every element of the maximal ideal is killed by p^(n−1)). Compose with a unit multiplier to fix 1. Then g(y), of additive order p^(n−1), is in the maximal ideal and has nonzero y tangent coefficient: modulo pA, an additive automorphism preserving 1 preserves the characteristic flag from the distinguished cyclic summand lengths n,n−1,…,1, and acts invertibly on every successive line of that flag. Concretely the reduction is triangular in the ordered basis (1,y,…,y^(n−1)); its y diagonal is nonzero. Compose with the inverse substitution y↦g(y) to arrange g(y)=y.

Now g normalizes the stabilizer of 1 in H, which is precisely Aut_ring(R). For an affine ring substitution σ(y)=dy+bp, we have gσg^−1(y)=σ(y), so g commutes with σ. Scaling y by a primitive Teichmüller lift d weights the i-th cyclic line by d^i. Through n<p all weights are distinct mod p. Thus g(y^i)=c_i y^i. The y^(i−1) coefficient in commuting with y↦y+p gives
```
 i p (c_i−c_(i−1)) = 0 modulo p^(n−i+1),
```
so for i<p, c_i≡c_(i−1) modulo p^(n−i). As c_0=1, all these scalars are 1 on the respective cyclic lines.

At n=p the sole repeated scaling weight is the pair (1,y^(p−1)). Since 1 is fixed, the only additional possible entry is a multiple b p^(p−1) of 1 added to y^(p−1). The same y↦y+p comparison still sets all diagonal entries to 1. Also y² is fixed, as p≥5. Therefore g must commute with σ:y↦y+y², because the normalized conjugate ring substitution has exactly that value on y. Applying the two compositions to y^(p−2) yields a difference (p−2)b p^(p−1); the coefficient p−2 is a unit, and hence b=0. Thus the normalizer is H also at n=p.

An automorphism of K now restricts to an element of H acting on A. Remove that action by inner conjugation. Faithfulness of H forces identity on the quotient, and comparing a cocycle with the central scalar −1 makes it an inner translation, since 2 is invertible on A. The same scalar and faithfulness give centerlessness. Thus K is complete. Its strictness relative to the first stage follows from the second-index formula. The product with the complete dyadic rail is complete, as the finite factor is its largest finite normal subgroup and has trivial center.

## Archive comparisons
- [Centered odd functions and the 60-phase tail](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/07-reflections/sun-minimal-odd-functions-and-sixty-phase-tail-2026-08-24.md): exploit separated character weights until the first exceptional fiber, then test the fiber separately.
- [Selector and first-mismatch atlas](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/07-reflections/selector-sidecars-cycles-first-mismatch-and-operation-saturation-all-frontiers-20260823.md): use the first non-affine mismatch to recover information a leading gauge cancels. Here the substitution y+y² detects the single scaling alias.
- [Cyclotomic jets and retained ordered legs](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/05-knowledge/results/research_continuation_map_20261208.md): a mod-p tangent computation alone loses higher filtered coordinates. Here y↦y+p reads the different precision of successive cyclic summands.

The first open thickness for this proof is p+1, with more collisions and a binomial coefficient divisible by p. This is a clock calculation, not a finite-table halting compiler.
