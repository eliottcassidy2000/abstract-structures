# A primorial cost for a long flat tail

The carrier is a marked prefix followed by a constant-gap arithmetic progression. For a prime that does not divide the gap shift, the tail is a permutation of residues. The first forbidden endpoint is the last first visit to the residues not already occupied by the head. The prime with the shortest stopping time need not be the smallest prime not dividing the shift.

In the phase-zero cap-18 core, a prefix of k gaps forces all odd primes through k−5 to divide the shift, whereas covering all through k+1 suffices for endpoint wheel admissibility. The least admissible shift is exp((1+o(1))k). At shift 105 the 13-wheel stops a gap before the 11-wheel. See [exact horizon and rungs](https://github.com/eliottcassidy2000/math/blob/62934b513a75ed4801e93076e692c9023ec0be24/research/fermat-gilbreath-phase-zero-prime-wheel-cutoff-primorial-law.md). See also [the independent first-missing-prime horizon](gilbreath-first-missing-prime-and-exact-tail-horizon.md).

The same tail collapses to a single residue at primes dividing the shift. This is why the proof yields an asymptotic length limit for one bounded shift but not a global proof of the conjecture across shifts. Whole-gap CRT coverage and exact primality certificates are separate stages.
