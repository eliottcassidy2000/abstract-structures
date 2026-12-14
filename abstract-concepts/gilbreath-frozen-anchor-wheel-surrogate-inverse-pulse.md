# A fixed anchor and a finite wheel do not force cooling

[Proof](https://github.com/eliottcassidy2000/math/blob/140b7b981bf755168687d79d96d7fe179a86c775/research/gilbreath_frozen_anchor_bounded_wheel_pulse_erdos_20261214.md) · [Frozen-start shear](gilbreath-wheel-shear-anchor-residue-count.md) · [Actual unanchored packets](gilbreath-unanchored-all-hot-prime-triangles.md)

**Construction.** Preserve any finite prime prefix including 2 and 3, then extend by a wheel-safe constant-step progression. Its second difference row has a stationary rightmost pulse M in column k, while the true initial odd parity mark is kept.

**Inverse budget.** The left trace over any k+1 successive times must supply binomial-weighted height at least M. Thus M>2^k guarantees a violation in each window. The finite spatial register also forces eventual dyadic time period via iterated nonexpansive one-dimensional returns.

**Example in the project’s 27 register.** Keep 2,3,5,7, then add 30 repeatedly to 7. All appended numbers pass 2,3,5. The second difference row cycles through (1,0,28), (1,28,28), (27,0,28), (27,28,28), with zeros to the right. Thus the left wall repeats 1,1,27,27. This is an exact toy recurrence, not a link to Collatz's 27 or a counterexample for true primes.

**Loss.** The cap is not required to be small, and the continuation passes only the specified wheel. Unlike the unanchored construction with genuine consecutive primes, here it is the *primality* mark that is lost.

## Growing-wheel transfer: when the tail really cools

The [Granville tail preprint](https://arxiv.org/html/2612.17568v1) supplies an eventual binary normalized tail and a hole-free next-gap interval. Its two adjacent conditional choices also give infinitely many positive tail apex pulses. With a finite prefix restored, each earlier layer folds against the next layer's current pulse. A positive pulse erodes any height above the cap; one positive pulse of layer j can account for at most j+1 distinct base pulses in this argument. Any finite prefix is eventually bounded by 2 in unnormalized units. One odd anchor forces height 1 without shrinking the tail's exact admissible next-gap window. For several prefixes, the upper endpoint enlarges by half the sum of the additional creases, rounded down in normalized units.

This contrasts with the hostile frozen-wheel constant-gap surrogate above: the variable growing-wheel probability law supplies the needed positive pulses and cap. Neither law supplies them on actual primes. [Proof and integer replay](https://github.com/eliottcassidy2000/math/commit/2cf2d900a4abac343b8cb2519308b450b06abeb8).
