# Quadratic prefix: one radical syndrome, not a sum over lanes

- **Carrier:** a quadratic Walsh bias on a union of dyadic address blocks with a shared translation space W. On an ordinary prefix, W consists of the low v₂(N) bits.
- **Mark:** decompose W into a nondegenerate symplectic part S and radical R. Keep χ(y)=B(y,·)|_R for the quotient address y; its rank is intrinsic on V/W.
- **Move:** summing over S contributes one common Gauss magnitude; summing over R forces χ(y)=q|_R+ℓ|_R. A linear correction chooses one syndrome lane, not a superposition of all lanes.
- **Exact consequence:** optimize only within a lane and multiply by 2^(dim S/2+dim R). Compare the [phase-table method](https://github.com/eliottcassidy2000/math/commit/f9d94af4ba33fb201196dede7767ea74aeb51649) on the remaining smaller affine pieces. Example: on 48 addresses the two blocks each permit bias 8, but their feasible lanes are disjoint, so the best combined bias is 8 and the pulse minimum is 20.
- **Boundary:** if there are no common directions the reduction does nothing; the seven-address sign obstruction remains. Like the [shared time-origin example](ordinary-rule30-common-time-origin.md), one common mark may be projected, while a relative coupling must be preserved.

[Proof, exact multiplicities, and 1,610 replay cases](https://github.com/eliottcassidy2000/math/blob/8e5333bc435de93c7ee947e87779a94e1fb3454d/research/gilbreath_quadratic_pulse_common_direction_syndrome_quotient_20261213.md).
