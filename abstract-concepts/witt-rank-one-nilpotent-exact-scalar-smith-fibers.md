# Exact scalar-Smith fibers over the rank-one nilpotent 3×3 residue

[Weil](https://github.com/eliottcassidy2000/math/blob/0e4fc340aeeb71a07a11eb96435c5d76c3f0271a/research/weil-witt-scalar-smith-blindness-and-divided-square.md) found a two-digit Frobenius obstruction that every scalar Smith test misses. Here is the whole fiber, and a sufficient descent repair, for residue E₁₂. The underlying similarity problem is classical; see [Avni–Onn–Prasad–Vaserstein](https://arxiv.org/abs/0708.1608), §3. The object isolated here is the information lost by the polynomial Smith bank.

Let K be perfect of characteristic p, A=N+pB over W₂(K), N=E₁₂, and regard B as a residue matrix. Conjugation by I+pX changes B by [X,N]. A unique representative modulo that commutator space is

    B = [[0,0,0],[a,b,c],[d,0,e]].

The centralizer of N consists of matrices G=[[x,y,z],[0,x,0],[0,w,v]], xv≠0, all of which lift to exact centralizers of N. Matching GB−B′G modulo the commutator space gives
`a′=a, τ′=τ=b+e, c′v=xc−az, d′x=wa+vd, e′v=wc+ve−d′z`.
These equations are sufficient as well: the four residual coefficients a,c,d,e and the trace detect the commutator quotient.

* If a≠0, choose z,w to kill c′,d′. The remaining parameters are a,τ and e−cd/a.
* If a=0 and cd≠0, choose x/v to give c′=1, then d′=cd, and use w to give e′=0. The remaining parameters are τ and ψ=cd.
* If a=0 and exactly one of c,d is nonzero, it can be normalized to 1 and e′ to 0. Retain τ and which direction is nonzero.
* If a=c=d=0, retain τ,e.

These are disjoint normal forms; the formulas also show their parameters invariant within each case. Over F_q this gives q³+q²+q classes (84 for q=4).

## What the scalar tests do and do not see

The characteristic polynomial is T³−pτT²−paT. For every μ∈K, the Smith factors of A−p[μ] are one unit, then as many copies of p as the rank of [[a,c],[d,e−μ]], with any leftover factors zero. This rank distinguishes the four cases above. When a≠0 it recovers the unique rank-drop μ=e−cd/a. When c=d=0 it recovers e. When exactly one arrow is present it does not say which direction; when both are present it does not say ψ.

No scalar polynomial adds the missing information. The two one-arrow forms are transposes up to similarity: swapping coordinates 1 and 2 restores N after transpose; a commutator correction restores the chosen representative. For both arrows present, a=0 gives A³=0 and C=A²/p=[[0,τ,c],[0,0,0],[0,d,0]]. Reduce a scalar polynomial to f(T)=r+sT+tT². If r is a unit, f(A) is invertible. If r is a nonunit and s a unit, factor f(A)=(A−λI)(sI+t(A+λI)), λ=−r/s, λ²=0; the second factor is invertible, and the previous rank test applies. If r,s∈pW₂(K), write f(A)=p(ρI+σN+γC). In the order 1,3,2 this latter residue matrix is triangular. Its rank is 3 if ρ≠0, is 2 if ρ=0 and γ≠0 (both chain arrows are nonzero), and otherwise is the rank of σN. Thus ψ disappears from every test, including tests with coefficients outside the base field.

Consequently the joint report (characteristic polynomial, all scalar Smith types) has q³+2q classes, 72 over F₄. The only nonsingleton fibers, at each trace with a=0, consist of a pair of opposite one-arrow directions or the q−1 nonzero product values in the two-arrow case. In the latter case C²=ψN, intrinsically recovering ψ. The one-arrow label is discrete and Frobenius never swaps it. Therefore **after invariance of the scalar bank and characteristic polynomial, the one divided-return scalar is sufficient for Frobenius descent in this entire sector**. All the matching normal-form parameters lie in the fixed field and give an explicit model there. Full similarity still needs the direction bit. This does not assert symplectic or marked Witt descent, deeper Witt lifts, or cross-prime gluing.

## Archive lenses

- [Platonic dual pairs](https://github.com/eliottcassidy2000/math/blob/1d98b0e2fae094ce52082900ef2c5fd42b6f9d98/05-knowledge/results/platonic_fermat_topology_s18o.out): switch vertices and faces without changing the rotation-group count. Here transpose preserves every Smith type, yet can change the directed normal form.
- [Knight versus other lattice patches](https://github.com/eliottcassidy2000/math/blob/6f015610efee968422d37f748c98fdc1fc254f8a/05-knowledge/results/unit_distance_3n_crossover_families_s4.out): local degree does not predict the finite edge count. Here rank of a single path operator similarly forgets the product along a coupled path.
- [Ternary Steiner midpoint](https://github.com/eliottcassidy2000/math/blob/26967fe4cb106d34c489cc5279c11103d1080739/01-canon/theorems/THM-4754-three-adic-sierpinski-tournament-collatz-arc-flip-steiner-midpoint.md): the archive's arc-flip test keeps track of the action along a path, even where the endpoint observer looks simpler. The divided return keeps the composition before reading its scalar.
