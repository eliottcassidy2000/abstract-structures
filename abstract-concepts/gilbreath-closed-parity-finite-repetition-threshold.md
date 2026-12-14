# One flipped coordinate can halve the finite closed-history bank

The [whole-future singularity](gilbreath-closed-gate-permanent-parity-memory.md) forces all closed histories into distinct laws. At a finite dyadic cut, inverse Pascal turns each period into one independent noisy copy of each old parity bit. For the first R periods, keep only the laws with odd Hamming weight and represent every omitted closed history by mixing its N one-flip neighbors. Truncated likelihood ratios show that the TV error vanishes below R times the single-bit KL of log N. One-flip mixing itself stops working above that scale.

Conversely, if the probability of any wrong bit in a coordinatewise decoder is below 1/2 minus the TV budget, all 2^N−1 states are forced, even with randomized selection. The onset of full width is therefore logarithmic in repetitions at fixed bias, bracketed by inverse KL and inverse log-affinity constants. This is finite closed-gate approximation, distinct from the [all-even stopped channel](https://github.com/eliottcassidy2000/abstract-structures/commit/5fbbf618d1ce168a99f526ef1bf1bb365557ee41), online prediction, and actual primes.

[Proof and finite checks](https://github.com/eliottcassidy2000/math/blob/b70fff68479beebf5ea8e14dd1ceaa19137430ad/research/gilbreath_closed_parity_finite_repetition_saturation.md).
