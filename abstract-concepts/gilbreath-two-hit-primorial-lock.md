# Two local first hits can lock a free letter before wheel testing

- **Carrier:** Three dyadic Pascal gap blocks, with the first two source letters 1 and 5 and the last positive letter free.
- **Mark:** Keep the two starting entries and the real joined seam offsets. A later seam is not a second reading of the original left trace.
- **Read:** Two local first exceedances constrain the largest gap H, and the full middle progression forces its gap F to be a multiple of the small-prime product P.
- **Lock:** Below 19P/8, the inequalities force F=P, exclude every full last block, and make 13 the only possible alternating letter. This reduces a combinatorial optimization to an ordered one-variable residue search.
- **Scale guard:** A unit normalization at each small prime distinguishes those wheels that force K to contain the prime from those that only constrain F. At the remaining primes retain the translated five progressions.
- **Scope:** [Sharp minima and replay at every dyadic width 32–2048](https://github.com/eliottcassidy2000/math/blob/caedb3e946c4e72513b7310c514a9a7599d7b0bd/research/gilbreath-two-local-first-hits-sharp-through-width-2048.md). This is joint congruence admissibility, not a consecutive-prime or Gilbreath proof.

This complements the [joined-wheel endpoint charge](gilbreath-joined-many-letter-wheel-endpoint-charge.md): endpoint data is necessary for legal composition even when each local first-hit read is already settled. Here the gain comes from combining inequalities with the step-size lattice before checking endpoints, not from bounding residue counts alone.
