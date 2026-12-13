# All-order fold charges with a sharp weakest-port bound

The [two-edit overlap charge](https://github.com/eliottcassidy2000/math/blob/c737877d1424e004940d9a08404ce266f7581402/research/hadamard_gilbreath_exact_two_edit_fold_charge_20261213.md) is the first instance of an exact decomposition at a fold with any number of marked edits. It complements the [Pascal parity reduction](https://github.com/eliottcassidy2000/abstract-structures/commit/3f4cea2cdfcb241f8e7bb502d85d07b7db3ad2b8). This is a local signed-integer identity, not a bound on consecutive prime gaps.

Let U(S) be the signed input for subset S of k marks, and expand it in Boolean Möbius coefficients u_T, so U(S)=Σ_(T⊆S)u_T. Write z=u_empty and a_i=u_{i}. Then the top output coefficient of |U| is
```
 Δ_[k]|z| + Σ_(|T|≥2) Σ_(S⊇T) (−1)^(k−|S|)
       (|U_before(S)+u_T|−|U_before(S)|).
```
Here the first term means iterated finite differences of absolute value with steps a_i. Introduce the remaining coefficients u_T in any fixed order, and U_before includes exactly the terms already introduced. The identity is literal telescoping: changing u_T changes precisely the vertices of the Boolean cube containing T. Consequently each such coefficient costs at most 2^(k−|T|)|u_T| in absolute top interaction, regardless of its sign or introduction order.

For the fresh term, select any two distinct marks i,j. Let O_ij(w) be the signed overlap length of the two intervals with endpoints 0,a_i and −w,−w−a_j, with sign sgn(a_i a_j) (zero if a step vanishes). The two-step overlap formula gives exactly
```
 Δ_[k]|z| = 2 Δ_(remaining marks) O_ij(z).
```
Hence the fresh term vanishes if the interval from z+Σ min(0,a_i) to z+Σ max(0,a_i) does not straddle zero. Without any sign information its absolute size is at most 2^(k−2) min_i |a_i| for k≥2: choose the first pair to include a smallest step. Each overlap has the same sign and magnitude at most that step. When k≥3 the remaining difference has 2^(k−3) positive and 2^(k−3) negative coefficients, not 2^(k−2) terms all of the same sign. For k=2 the separate bound is 2 min_i |a_i|. Thus the k≥3 bound gains a factor of two over summing all unsigned overlaps.

At k=3 the constant is sharp: set all a_i=a>0 and z=−a. The two selected overlaps at z and z+a are a and zero, so the top coefficient is −2a. If just one interaction u_T is inherited, its exact correction is the corresponding inner signed sum above. This separates a genuine new multiway sign crossing from amplification of lower-order corrections already paid for. A global bound still needs to determine which crossings can coexist on the actual prime endpoint intervals.
