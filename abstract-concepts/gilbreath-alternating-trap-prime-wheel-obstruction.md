# A periodic fold trap may be locally impossible for primes

[Sharp prime-edge proof](https://github.com/eliottcassidy2000/math/blob/81531eaf0f1fe79de17977803a2c226fd074fc21/research/gilbreath_exact_alternating_25_prime_wheel_obstruction_20261214.md) · [Physical palindrome embedding](https://github.com/eliottcassidy2000/abstract-structures/commit/f85b2a65319488dacd9dfcb3fdaf76a31a8afc82).

**Object:** specified common drivers and the actual top-row half-gaps. Reverse the triangular difference recursion with both signs, keep positive raw gaps, then test the cumulative offsets, not the driver values, modulo small primes.

**Minimal example:** (2,5,2,5) gives four raw edge rows. Three fill mod 3 and one fills mod 5. It never occurs even on one edge of any width on primes above 5. Three readings do occur on both prime edges. Local dilation costs split: 3 for one edge, 5 for two edges glued at minimal width. (5,2) in the opposite phase admits six common readings locally, without an observed prime occurrence.

**Next test:** check scaled or reverse words while retaining the normalized entering midpoint. Uniform gap translation preserves the deeper rows but changes the first driver. Do not infer a prime pattern merely from a survivor of the modular wheel.
