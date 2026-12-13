# Shiu supplies dyadic impulses on fixed prime walls

[The fixed-column theorem](https://github.com/eliottcassidy2000/math/commit/f54436c9963e445f8d31c23729ca443e73ae140d) differs from the existing moving-right-endpoint Shiu annuli. At every aligned dyadic time scale, sum the parities of a fixed prime half-gap column over each block. This signal is the temporal derivative of the Pascal transform of the corresponding decimated prime-color tape. Shiu supplies arbitrarily long runs of both input colors even after decimation. The Pascal Möbius chart and a temporal difference cannot turn this into an eventually periodic signal. Two finite opposite runs give an explicit certificate for both output signs after a requested depth.

Together with [binary wall retirement](gilbreath-binary-signal-wall-retirement.md), this supplies the infinite odd impulses on actual primes without a random model. A fixed column that becomes genuinely binary retires every column to its left eventually. It does not establish that any fixed column does so, or that its zeros are uniformly spaced.

## Finite short-filter bank

[The affine Hankel-rank extension](https://github.com/eliottcassidy2000/math/blob/d5f1c8eefdb74ea6c2a3ea0f404f9d45503a56f2/research/hardy_gilbreath_prime_wall_finite_affine_rank_20261213.md) uses two late opposite sampled runs to rule out every recurrence of degree at most d, including constant output, on the same marked window. Moving a proposed recurrence through Pascal makes a short filter on the sampled input. The two runs retain opposite colors, which contradicts the periodic transform of the finite prefix. Actual consecutive-prime certificates at dyadic strides 1,2,4,8 were verified. No independence, pattern frequencies, or integer wall binarity follows.
