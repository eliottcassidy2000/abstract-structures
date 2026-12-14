# All even histories give an exponential cut rank

Start from [the marked finite forecast](gilbreath-hidden-clock-finite-horizon-hankel.md), but retain every even history at a fixed cut. Conditional on both sides remaining even, invert the past Pascal transform; the future is an invertible linear image of the old bits plus fresh biased binary noise. The old-bit matrix is a consecutive-binomial block, made unitriangular by forward differences. The future rows are all translates of the noise law, and their Walsh eigenvalues are nonzero for every nonzero bias.

At a balanced cut of length 2m the subtable rank is 2^m for all biased divided-bit laws. With fair parity the full table's nonnegative rank is exactly 2^m, attained by a finite generator that samples a representative even future until its first 1. This is also the exact minimum maximum hidden width for time-inhomogeneous generation of the finite block. A smallest-singular-value bound gives a positive power of 1/ε as a lower bound for approximating the full process, while a rare-gate cutoff gives an O(1/ε) upper bound. This is not the logarithmic zero-run label problem or a prime-gap model.

[Proof and sharp finite generator](https://github.com/eliottcassidy2000/math/blob/4e03128b7c4802beb3cc2f77997bc436d16ca084/research/gilbreath_all_even_cut_exponential_hidden_rank_20261214.md).
