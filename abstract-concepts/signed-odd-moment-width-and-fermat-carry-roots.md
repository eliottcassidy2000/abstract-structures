# Signed moment capacity splits into occupancy and a Fermat carry

[Proof and exact signed seed replay](https://github.com/eliottcassidy2000/math/blob/a8fa2ad913862500c6e6c1d464bd8ff52707b8e6/research/weil_signed_odd_prime_moments_balanced_exact_small_widths.md).

**Carrier:** an odd prime p with equal preassigned sign shores. The lower moment residues pin a net occupancy at each nonzero residue; the last seed bit constrains those integer occupancies, not the local Vandermonde derivative.

**Exact small widths:** 8,16,24 total at p=3,5,7, even allowing unmarked support. For the all-low-zero obstruction in a two-block packet, an unoccupied residue must correspond to a root of ((t+1)^p−t^p−1)/p mod p; every nonroot must be paid for by a canceled pair. The derivative’s dual missing-coordinate test is what observes this carry.

**General separation:** at p≥5 the balanced budget for all lower occupancy tags with a full set of marks is exactly (p²−1)/4 per shore, before imposing the last seed bit. The sharp full-width formula at larger primes is not proved here. Finite-precision sufficiency on a singular family is not an all-depth lift or permission to change source sign multiplicities.
