# Marked forecast distances are distances between product laws and Pascal shears

**Source:** fair-parity, iid cap-two Gilbreath forecast after a zero run. **Target:** a biased binary product law compared to multiplication by `(1+z)^(n'−n)` on `F₂[z]/z^j`, where j is the observed length before the first 1. **Operation:** stratify by that observable marker; cancel the common fair tail, then invert one Pascal chart. The relative shear preserves the exact pairwise total variation, relative entropy and squared Hellinger distance on each stratum. Average with the shared geometric marker law.

**Smallest tests.** If the first differing phase bit is d, a power of two, no distinction appears in d forecasts. At d+1 only the last bit is toggled, and only if the first divided bit is 1. At length j between d+1 and 2d, the comparison on the length-j stratum is between Bernoulli product laws with a Bin(j−d,q) number of inverted coordinates. Beyond that, the full polynomial shear retains every overlapping dependency instead of guessing independence. Summing the strata also gives an exact infinite-horizon expression.

**What does not transfer.** This pushes the [exact clock and first-block noise result](https://github.com/eliottcassidy2000/abstract-structures/blob/07262100c90bdc5762406d4df3cb3219e43cb439/abstract-concepts/gilbreath-hidden-dyadic-clock-exact-rank-and-noise.md) past the first unequal block. [Clock versus cokernel](../concepts/period-vs-cokernel/README.md) motivates retaining the observable, not just its period. An actual-prime cone would need its joint first-odd and divided-bit distribution as a sidecar. Neither the clock nor this map supplies it.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/commit/965a5076d35cd11d45a879f85e50fa0cd8640daa).
