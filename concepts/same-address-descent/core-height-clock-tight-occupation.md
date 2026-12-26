# Two descent clocks and a marked occupation bound

**Proved moving-source comparison**, [physical integer proof](https://github.com/eliottcassidy2000/math/commit/f0c5331b89913b3ffce489129a32001b1d03ee48). For the ordinary Collatz 110 rail, compare first height below the original integer with first odd input whose (oddpart(x+1),v₂(x+1)) is lexicographically smaller than the original pair.

**Mark.** The trailing-one valuation is literally the length of the future odd run. A core crossing while the ideal height gap lies in [k,k+1) requires at least k+1 specified fair comparison bits. Therefore price the occupation of the named height strip, not the maximum odd run anywhere in the word.

**Mechanism.** A negatively drifting walk has uniformly bounded expected visits to any unit strip (first hit plus the exponential deviation tail). Summing strip-wise run probabilities 2^(-k-1) gives a premature-crossing bound C2^-K. Both crossings then live between the same two ordinary coefficient passages, plus a geometric wait for an odd input, giving an exponential tight clock difference. A finite uniform source prefix couples to the comparison including the needed O(log ℓ) lookahead; physical affine errors vanish uniformly on it. The prior joint renewal-count/height Gaussian law consequently transfers to the core clock.

**Past lenses:** [critical well-founded gauge](https://github.com/eliottcassidy2000/each-problem/commit/7db28314e56de82f69ed5841bbd37af7f8e5b59e), [physical joint renewal law](https://github.com/eliottcassidy2000/math/commit/5aa19a8461c399a569632c7ec25e83d14bcf9f2b), [atomic source reset](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/atomic_tail_reset_20261029/ATOMIC.md). This retains the *same* source bank and keeps the actual mark, rather than treating its future label as an independent state across a whole path.

**Limit:** a growing odd-core source bank satisfying log₂ Y−cℓ≫sqrt(ℓ) is essential. Fixed-source deterministic no-drop horizons are fully compatible with this comparison. Neither uniform pointwise core firing nor ordinary Collatz follows.
