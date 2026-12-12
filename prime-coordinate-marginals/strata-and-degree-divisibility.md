# Stable congruence data from strata

**Carrier:** a finite-type scheme over a finite field, with a finite inventory of geometrically integral strata and their constant fields. A stratum with field degree e contributes all sufficiently large multiples of e as available extension degrees; no other degree can arise from it.

**Operation:** retain the union of the divisibility sets, not just the gcd. The least set of primes meeting the degree bank equals the least set that meets every stratum constant degree. An exact powered polynomial read then collapses prime coordinates in a root-of-unity packet. The [threshold and realization proofs](https://github.com/eliottcassidy2000/math/blob/7f4abe93318749e8f7d963a09c4240eefe5ebf52/05-knowledge/results/deligne_fiber_strata_power_degree_banks_20261212.md) connect the combinatorial obstruction to actual geometry.

**Failure test:** a connected exceptional fiber can have degrees 6,10,15 as generators. These have gcd one, but there is a two-prime hitting set. It is invalid to reconstruct the original multiset by a Bézout identity on exponents when the eigenvalues were unmarked across power reads. Lower-dimensional strata may add a decisive degree even when top components give none.
