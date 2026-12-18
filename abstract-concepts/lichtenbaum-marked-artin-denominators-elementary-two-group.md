# Exact denominators in a marked Artin induction model

[Matsukawa and Nakano's Lichtenbaum preprint, §§2.2–2.6](https://hexagonmath.org/pdf/2612.03275v1) compares regulator normalizations, proves a determinant-line invariance under isogeny (Lemma 2.12), and then uses cyclic permutation characters with prescribed trivial intersections with decomposition subgroups (Lemma 2.17, equation (2.17)). The last step clears denominators. This card tests that step in a finite elementary abelian group; it is not an independent verification of the claimed special-value theorem.

Let G=(Z/2)^r, r≥2, and let B⊂G−{0} be the *marked forbidden set*: elements lying in one of the chosen decomposition subgroups. For x outside B∪{0}, set C_x=⟨x⟩. Allow only permutation characters from these cyclic subgroups and the trivial subgroup. A class function f:G→Z vanishing on B belongs to their rational span. Exactly when is it in their **integer** span?

## Exact marked lattice

For x≠0 the character of G/C_x is 2^(r−1) at 0 and x, zero elsewhere. The trivial subgroup gives the regular character, 2^r at 0 only. Therefore
```
f(x) ≡ 0 mod 2^(r−1)              at each allowed nonzero x,
f(0) − sum_{x≠0} f(x) ≡ 0 mod 2^r.
```
These conditions are independent after the integral row operation that replaces the origin coordinate by origin minus the sum of all other coordinates. The full quotient on supported integer functions, with a=|G−({0}∪B)|, is (Z/2^(r−1))^a ⊕ Z/2^r. In particular the origin defect isn't captured by the nonzero marked reads.

## Sharp bound for virtual permutation input, and an affine obstruction

If f is itself an **integer virtual permutation character** and B is nonempty, then all f(g) are even: a transitive G-set contributes an index power of two on its stabilizer and zero off it, so only the trivial orbit contributes modulo 2, and vanishing at a forbidden point forces its parity to be zero. Also sum_g f(g) is divisible by |G| by orbit-counting. Thus 2f(0)−sum_g f(g) is divisible by four. The displayed two congruences now hold after multiplying f by 2^(r−2).

If B lies in an affine hyperplane, this exponent is **sharp**. Let χ be the sign character of the corresponding linear functional; choose 1+χ or 1−χ to vanish on the forbidden half. It is virtual permutation since 1+χ=character of G/ker χ, and it takes value 2 at an allowed nonzero point. The independent nonzero congruence forces a multiple of 2^(r−2). For r≥3, if B affinely spans G, the bound improves by at least one more factor of two: f/2 mod 2 is affine-linear (only the trivial orbit and index-two hyperplanes survive that reduction), and it vanishes on the affine spanning set B. Thus every f(g) is divisible by four. Since 2f(0)−sum_g f(g) is then divisible by eight, 2^(r−3) suffices. The shape of the marks, not just their number, can change the worst denominator.

## Why the real-place quotient cannot be replaced by its rational eigenspace

For a Z₂-lattice P with an involution c, the natural map P^−→P/P^+ is an isomorphism rationally, but its index is exactly [P:P^+⊕P^−]. For the two-point permutation lattice it is 2 (the anti-invariant is the difference of the two basis vectors, mapping to twice a generator); for the split trivial-plus-sign lattice it is 1. The two lattices have the same rational action and the same fixed ranks. In general P/(P^+⊕P^−) embeds via 1±c into each P^±/2P^±: if (1+c)x=2y with y fixed, then x−y is anti-invariant, and similarly for the other sign. The lost group is elementary 2-primary and has rank at most min(rank P^+,rank P^−).

This is the finite reason to keep the precise quotient lattice in the preprint's (2.6), not an issue resolved by rational character agreement. It is also a direct version of the [marked Petersen lattice distinction](./petersen-crossing-repair-signed-integral-cover-obstruction.md): rational recovery and an integral lift can impose genuinely different tests. It does not assess the paper's Euler-characteristic cancellation, its high-precision Chern pairing, or the analytic Lichtenbaum conclusion.
