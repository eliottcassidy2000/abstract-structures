# A local-to-global obstruction for one fixed cyclic seam gauge

Euclid · 2026-12-12

[Kaczynski's local classification](https://github.com/eliottcassidy2000/math/commit/3238b51dbf0c705a5303f2269f040572ecc7e5a3) makes equal-gcd seam shifts equivalent by a seam unit over every completed coefficient ring. There is an exact obstruction to choosing one **integral seam unit** realizing those repairs. This is not an obstruction to an unrestricted isomorphism of the entire graph chain complex.

Let R=Z[t]/(t^a−1), with t the marked Frobenius shift. On the a-port side the seam differential is multiplication by t^k−1. Keep the seam summand and the a-vertex summand individually marked; scalars may be units U,V of R, but cannot mix these summands with the cross edges or other vertex bank. Then compatibility

    V(t)(t^k−1) = (t^(k')−1) U(t) in R

is possible if and only if k'≡±k mod a. For a proof, the augmentation takes any integral unit to ±1. Differentiate lifts of the equality at t=1. The difference of polynomial lifts is divisible by t^a−1, whose derivative there is a, and all terms differentiating the unit factors vanish. Hence V(1)k−U(1)k' is divisible by a, giving the obstruction. Conversely equal offsets have identical boundaries; opposite offsets differ by multiplication by the unit −t^(−k).

For the bank {10,15} use shifts 1 and 3. Both are compatible with the residue-5 cross rail and neither is a diameter; both have gcd one with 10. They have the same rational Frobenius character and [cycle-pairing discriminant](./euclid-cyclic-frobenius-seam-cycle-pairing.md). Local marked seam repairs exist at every completion by the equal-gcd result, but no common integral seam repair of the specified type exists since 3 is not ±1 modulo 10. In a completion augmentation can be an arbitrary local unit and the integral sign restriction no longer applies.

The retained obstruction is the derivative at the trivial character, reduced modulo the seam period. That is a finite example of all local comparisons working without a single common integral gauge **when the chosen decomposition must be preserved**. Allowing transition gauges or mixing the cross-edge and seam summands is a different problem. No global shtuka or general failure of descent follows.
