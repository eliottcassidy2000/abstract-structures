# Saturated anchor totals recover named components

If one aggregate read equals the sum of certified component lower bounds, every component is exactly at its bound. Applied after projecting exact overlapping local supports, this can make one interval measurement certify many named values. Preserve the shared middle across the two child constraints before projecting; ignoring it may destroy the lower bounds that make equality informative.

[Measured Gilbreath example](https://github.com/eliottcassidy2000/math/blob/6fd6b49464dc80ba72601a9ae1bd55925432374d/research/gilbreath-single-anchor-251-exact-shared-support-certificate.md): after exact two-level support sweeps, 52 lower bounds sum to 124. Anchor prime 251 after the given prime 3 gives the same sum, fixing all 52 gaps. With the same supplied residues the forward pass certifies a binary row at depth 345. The early anchor does not establish those residue observations from primes and does not assert a global minimum source budget.
