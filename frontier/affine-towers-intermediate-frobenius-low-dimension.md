# All intermediate affine Frobenius towers have length at most one

Let q=p^f>2, d≥1, V=F_q^d, L=GL_d(q), and let H be any subgroup of Gal(F_q/F_p). Put G_H=V⋊(L⋊H). Then
```
Aut(G_H) = AΓL_d(q),    Out(G_H) ≅ Gal(F_q/F_p)/H.
```
In particular AΓL_d(q) is complete. This extends the [prime-field classification](https://github.com/eliottcassidy2000/math/commit/e6d005441f56103062f7cb516a014c323889de4c) and the [concurrent d≥3 extension](https://github.com/eliottcassidy2000/math/commit/e92eb7daf125a9beeca2b1fb1f816bab3b64ac34) to d=1,2 and every partial Frobenius subgroup. The standard semilinear notation is as in [FinInG's affine geometry documentation](https://docs.gap-system.org/pkg/fining/doc/chap9_mj.html). No literature priority is claimed.

Write K=L⋊H. A normal p-subgroup P of K meets L trivially: O_p(L)=1, since a normal p-group fixes a nonzero vector by orbit counting and its fixed subspace is L-invariant. Therefore [P,L]=1. The commutant of L on V as an F_p space is exactly F_q; in dimension at least two this follows already from the elementary transvections (commuting with E_ij forces diagonal equal blocks, and commuting with every scalar multiple of E_ij makes the block F_q-linear). In dimension one use the multiplication maps. It follows that P lies in the scalar group of order q−1, so P=1. Consequently V=O_p(G_H) is characteristic.

An automorphism restricts on V to an F_p-linear map normalizing K, since the faithful action of G_H/V is preserved up to conjugation. Conversely every such normalizer induces an automorphism. Those restricting to the identity on V correspond to cocycles of K in V. A nonidentity scalar in L is central in L with invertible scalar-minus-identity, so the restriction of every cocycle to L is a coboundary by comparing zh and hz. Subtract it. A cocycle vanishing on L has values fixed by L because L is normal in K; there are no such nonzero values. Therefore the cocycle kernel consists precisely of the inner translations.

To identify the normalizer:
* If H=1, recover F_q as the commutant of L. Its normalizer in GL_(df)(p) is exactly ΓL_d(q): conjugation on the field is a field automorphism, and removing it makes the map F_q-linear.
* If H≠1 and d≥2, then q≥4. The stable derived subgroup of K is SL_d(q): the quotient is solvable (an extension of determinant and Frobenius groups), and SL is perfect. For d≥3 this follows from the elementary three-index transvection commutator. For d=2 use diag(a,a^(-1)) with a²≠1, whose commutators give all upper and lower transvections. The commutant of SL is F_q by the same transvection argument, so normalizing K again forces semilinearity.
* If H≠1 and d=1, write H=〈Frob^s〉, s|f, s<f. Now K′=(F_q^*)^(p^s−1) is characteristic, cyclic of order (q−1)/(p^s−1)>p^(f−s)≥p^(f/2). A generator cannot lie in any proper subfield. Thus K′ itself generates the field algebra, and normalizing K forces semilinearity here as well.

Every semilinear map does normalize K, since H is normal in the cyclic Galois quotient. This proves the normalizer equality. Finally centralizing the translations forces trivial linear part, and invariant translations vanish, so G_H is centerless. The quotient by inner automorphisms is exactly the remaining field automorphisms.

The archive comparisons are the [outer transvection coordinate](https://github.com/eliottcassidy2000/math/commit/6e4dd58110b8562ee5b7a9a9454787a61352b634), which fails to survive a nontrivial scalar; the [plane stabilizer](https://github.com/eliottcassidy2000/math/commit/3e74acb6fc4b39cae86e22fa574b86b24c39b08d), where dimension two requires its own elementary diagonal commutator here; and the [thick semilinear self-normalizer](https://github.com/eliottcassidy2000/math/commit/5732ae804254d44e3d44f4faa1c3bc8d1fc222c3), whose recoverable field becomes characteristic via a different subgroup in dimension one. These groups cannot yield an unbounded ordinary automorphism countdown on their own.
