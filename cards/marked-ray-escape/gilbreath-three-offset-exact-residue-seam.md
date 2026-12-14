# Three unsigned seam samples recover the exact height and orientation

The [half-integer quotient](https://github.com/eliottcassidy2000/math/blob/258c8ee5ac99b0f2692242f9b39f011f7ae50485/research/gilbreath_mod_three_cliff_seam_half_integer_quotient_20261214.md) decides binary height at mod three, but still calls for a named orientation to recover the bit. We can recover the **entire lifted height for any surviving fine slots**, without tracking intermediate branch decisions, by using three neighboring formal lifts of the same coarse cone.

Take any modulus m≥3 and a middle row of multiples of m. Divide the middle row by m. Choose each exterior seed at its half-integer midpoint, and then perturb those midpoints independently by real amounts δ in (−1/2,1/2). Before the first meeting each boundary update folds at an integer. Therefore the whole named boundary route is affine on its starting open unit cell, with derivative σ_L or σ_R in {−1,+1}; this also holds when the original integer end height is very small. The final signed difference has the exact form

    d + σ_L δ_L − σ_R δ_R,

where d is the signed difference of the two half-integer boundary values at the midpoint. The observable seam is its absolute value. For the actual old integer inputs with fine slots s_L,s_R, take δ_i=s_i/m−1/2 and multiply the result by m. This is an exact all-slot lift of the quotient.

## Three samples, adaptively chosen

Read the unsigned midpoint seam v=|d|. Fix a small rational e, e.g. 1/4.

- If v≥1 (d is an integer), read the unsigned seams at perturbations (e,0) and (0,e). Neither crosses the sign of d. Comparing each output with v gives the two relative signs sign(d)σ_L and −sign(d)σ_R. Thus the exact unsigned value for every (δ_L,δ_R) is determined.
- If v=0, a one-side perturbation always has value e, so it is blind to the relative slope. Instead read just one additional seam, at (e,e). It equals 0 or 2e, distinguishing equal and opposite slopes. This one bit suffices to recover |σ_L δ_L−σ_R δ_R| for every choice of perturbations.

In particular the 0-versus-1 bit at a mod-three binary seam can be inferred with **one additional unsigned run in the reduced cone**. There is no need to instrument all fold signs. Conversely, one-sided probes at a zero midpoint cannot distinguish the two possible response functions, even at arbitrary infinitesimal precision, because one coordinate sees only its absolute coefficient. This is why the perturbation must pass through both ports jointly. In the four-vertex tournament XOR chart, the two inputs are which route reflected; their relative sign is exactly the needed bit, not either route’s sign by itself.

For an actual prime run these are formal perturbations of input half-gaps within a quotient; the perturbed inputs need not be primes. This is an exact smaller finite test and provides no deep bound at the prime-3 wall. Compare the earlier [exact orientation seam](gilbreath-mod-three-seam-without-dominance.md) and [common site labels in two-point escape reads](README.md): the shared perturbation reads what separate unsigned responses cannot.


## One integer probe by asymmetric stamps

[Sharp single-apex packing](https://github.com/eliottcassidy2000/math/blob/a56b4584abf06d28cf1f9f8fe1723b1ab1a31705/research/gilbreath_single_integer_seam_probe_sharp_three_five_20261214.md): scale five and use exterior cell stamps (3,4). Rounding the apex divided by five gives the coarse height; the fine remainder has four distinct signed values when that height is positive, and two unsigned values when it is zero. With complementary slots, scale three and stamps (2,1) suffice, since only the sum of the two relative signs is used. Both scales are sharp for fixed integer stamps when the decoder sees only the apex and desired fine slots. This packages the multiple probes rather than changing any of the folding dynamics.
