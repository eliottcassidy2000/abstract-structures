# One harmonic suffices for actual Paley elliptic face curves

The [general Chebyshev decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/2cc38ccbe5c634c1959c070175078b95921ee1c0/abstract-concepts/paley-chebyshev-recovery-frobenius-blocks.md) needs orders 2 and 3 on odd extension degrees for arbitrary ordinary elliptic reductions. **For the split Paley cubic and quartic curves, ordinary covariance alone suffices.** The general quartic/sextic-twist counterexamples do not preserve full rational two-torsion.

## Torsion lemma

Let E and E' be ordinary elliptic curves over the same finite field F_q of odd characteristic p. Suppose each has full rational m-torsion for the same m≥2 prime to p, and their ordinary Frobenius fields agree. Let K be that quadratic field and choose the two Frobenius roots α, β above the same prime ideal over p (replace by a conjugate if necessary). Their norms are q=p^f, and ordinarity puts their entire p^f ideal at the chosen split prime. Thus α and β generate the same ideal of the maximal order O_K, so β/α is a unit u of O_K.

Since Frobenius fixes E[m], α−1 annihilates E[m], and factors through the separable quotient [m]. Hence α−1 belongs to m End(E), and in particular to m O_K. The same holds for β with its possibly different endomorphism order. Because α≡1 mod m, the equation β=uα gives u≡1 mod m in O_K. Every unit of an imaginary quadratic order has absolute value one. If u≠1, then its nonzero difference u−1 has absolute value at least m (a nonzero algebraic integer in an imaginary quadratic field has absolute value at least one) and at most 2. For m≥3 this is impossible; for m=2 equality forces u=−1. This works even if the two curves have different j-invariants or different endomorphism orders.

## Paley consequence

A cubic Y²=(X−a)(X−b)(X−c) with distinct base-field anchors has all three nonzero two-torsion points rational. A split quartic has the same property by sending one rational branch point to infinity, giving a split cubic up to a twist. Therefore ordinary Paley traces in the same field are equal or opposite at the base field, and the signs persist on odd extensions. Distinct fields have independent cosine clocks as in the [split-prime argument](https://github.com/eliottcassidy2000/math/blob/865d81d3d7a1f8f76c387bac46395ef8adb24cf6/research/gauss-paley-face-alias-independent-frobenius-phases.md).

In particular, along odd d, for X_d=a_d/(2q^{d/2}) and Y_d=b_d/(2q^{d/2}), the limiting value of 2·mean(X_d Y_d) is **+1** for the same signed clock, **−1** for opposite signs in the same field, and **0** for distinct fields. No degree residue needs to be retained. Over all d, the second harmonic detects a common field, but the first harmonic can miss opposite signs because both parities are averaged. The [Paley(79) twist pair](https://github.com/eliottcassidy2000/abstract-structures/blob/d9316b93678cea6783736e9db99d905fc5586146/abstract-concepts/elliptic-paley-four-anchor-face-trace-obstruction.md) shows the need for that extra harmonic when all degrees are pooled. The [Paley(331) and Paley(599) fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/3c277d255fee5b4cc0589be6058f2e3d4f944875) give independent fields and sign-paired blocks, respectively.

With exact arithmetic the field is also read from a single labeled ordinary trace over any known extension: Q(√(a_d²−4q^d)) is unchanged, since the two unequal p-adic valuations of α^d preclude a rational root. The covariance result is a low-order *pooled statistical* statement, not a rank computation.

**Dictionary.** The marked branch vertices retain an integral datum (rational torsion), not just the archimedean Frobenius spectrum. The [observation atlas on finite-precision unit calibration](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) gives an analogous lesson: an integral congruence on the relative unit can remove phase choices invisible in scalar norms. No cryptographic construction or hardness assumption is involved.

## A finite, uniform covariance bound

For the first N odd degrees, let C_N=2 mean(X_d Y_d). Let t,u be the base traces. If the fields differ, then |t|≠|u|. Writing cos θ=t/(2√q), cos φ=u/(2√q), product-to-sum gives C_N as the sum of the two odd cosine averages with frequencies θ+φ and θ−φ. The first-N odd cosine average at frequency v is sin(2Nv)/(2N sin v) when the denominator is nonzero. Also |sin(θ+φ)sin(θ−φ)|=|t²−u²|/(4q). Since each sine is at most one in absolute value,

`|C_N| ≤ 4q/(N |t²−u²|) ≤ q/(12N)`.

The second inequality uses ordinary nonzero base traces, full rational two-torsion and q≡3 mod 4: t,u are nonzero multiples of four, so the smallest nonzero difference of their squares is 48. In one field, C_N differs from its sign ±1 by at most q/(N |t|√(4q−t²)), again by the odd cosine formula, now with frequency 2θ. Here |t|≥4 and 4q−t² is a positive integer congruent to 12 mod 16. Thus the same-field error is less than q/(12N) as well. In particular **N>q/6** gives an exact finite classification by nearest value in {−1,0,1}. This is a sufficient budget, not a claim of optimality.
