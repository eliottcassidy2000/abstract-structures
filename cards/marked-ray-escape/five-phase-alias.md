# A five-phase hit-law match that is projective after all

**Correction:** The previous version's claimed five-phase nonprojective witness and threshold were false. In the frame computation det(∞,∞) was accidentally 1; it must be 0. The explicit projectivity x↦(x−37)/(x−1) carries (∞,0,1,37,128) to (1,37,∞,0,191) over F₂₈₁.

The named hit-law agreement itself is correct: x↦x¹⁶⁹ has exactly five multiplier phases and sends the finite differences (37,128,36,127,91) to (37,191,36,190,154), as required by the slope criterion. This is a labeled hit-law match whose unordered projective geometry is the same.

A genuine six-phase example is x↦x¹³ on F₇₃: the cross-ratio 17 maps to 56, and its difference from 1 maps from 16 to 55. The cross-ratio orbits are disjoint. The [later complete computation](https://github.com/eliottcassidy2000/math/blob/52b50d83ba163c3f7c6ac8aa76b6b85b732e7cd4/research/grassmann_five_phase_semilinear_rigidity_and_exact_six_phase_threshold_20261214.md) puts the non-semilinear minimum at six for arbitrary banks. If only projective equivalence is allowed, five phases suffice in characteristic two: see the [complete F₁₆ orbit census](frobenius-orbit-census.md).

## Five phases cannot fake a quartet: a uniform proof

Normalize the bank to {∞,0,1,x}. If x moves, let a=x^(u−1), c=(x−1)^(u−1). The hit condition gives x=(1−c)/(a−c), y=f(x)=a x, and c≠1,a. The phase group has order five, so a is a generator and exactly one of c=a²,a³,a⁴ occurs. Each is already a familiar projectivity:

- c=a² implies a(x−1)=1, giving y=x/(x−1).
- c=a³ implies a=c². The identity (a−c)²−a(1−c)²=(a−1)(a−c²) gives y=1/x.
- c=a⁴ implies ac=1. Substitution gives y=1−x.

All three maps preserve the unordered base triple. Thus any genuine five-phase alias needs at least five directions, in every field. In particular six phases are the exact threshold *for quartets*. This proof does not settle banks of five or more directions: the projectivity chosen for one moving slope need not cooperate with the others.
