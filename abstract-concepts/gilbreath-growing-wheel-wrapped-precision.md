# Growing-wheel precision at the square-root cutoff

Start from [coupled independent endpoint bits](https://github.com/eliottcassidy2000/abstract-structures/commit/6832135bc9e10a5c04fb2c796004bcad8b0f90c8). Above half the log-rank exponent, concentration makes uniformity impossible, even if one discards the wheel mark. For the logarithmic transition, retain the wheel class and condition on a central rank window lying inside one wheel block.

The physical standard deviation is Σ=√V log x at endpoint location x. On a marked wheel column the index has standard deviation Σ/Q, where Q is the block wheel modulus. Reducing its Gaussian approximation modulo M=2^(k−1) gives the exact wrapped-normal transition for joint TV with the wheel column retained: uniform below M≪Σ/Q, concentrated above M≫Σ/Q, and a nontrivial wrapped profile at comparable scales. This is not an unmarked transition or a claim across block boundaries. The theorem is for independently retained wheel survivors, not the primes or the higher bits of an integer apex.

[Proof and marked local limit](https://github.com/eliottcassidy2000/math/blob/d5a99ee3dd7b5cd6f10386f6d958db8baf250c6d/research/gilbreath_growing_wheel_low_bits_sharp_marked_cutoff_20261214.md).
