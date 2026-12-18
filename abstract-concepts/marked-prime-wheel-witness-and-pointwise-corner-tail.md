# Mark a surviving wheel prime before summing small divisors

A mixed lag-box sum telescopes at its corners. If one side length contains the wheel through Y, each surviving term must have a prime p>Y in that side's denominator. Remove this prime, estimate the off-prime convolution, and then impose neutrality in the marked p-coordinate. For a fixed witness p, the total absolute mass is O(p⁻²), giving pointwise O(1/(Y log Y)) in orders three and higher, uniformly in strides. At order two the harmonic sum gives O(1/Y²).

[Proof and domains](https://github.com/eliottcassidy2000/math/blob/0bd2ed4a947e319a5b7a7a10f36c81b80f3e9f64/research/ramanujan-sieve-corner-wheel-tail-without-epsilon-loss.md). This sharpens the prior epsilon-loss bound by retaining a named prime instead of using the size of its whole denominator. The signed mixed projection is necessary on nonunit strides. This bounds the CRT sieve forecast, not the observed prime residual.
