# A uniform noisy-block bank with a separate stopping budget

[Proof and bounds](https://github.com/eliottcassidy2000/math/blob/3e30617bb075a9349532c03880fcac106430e12b/research/gilbreath_stochastic_forecast_second_moment_upper_20261214.md) · [Exact fixed-cut channel](https://github.com/eliottcassidy2000/abstract-structures/commit/5f58e829c37c78418032d593bc1a4b9e0ec8cf78).

**Object:** at a known cut, each past chooses a mixture of a shared bank of entire future laws. Before the first odd input, the decoded bits form a binary symmetric channel from the past contribution word. Fair bits follow after the gate closes.

**Move:** synthesize the joint law by product components conditional on a noisy common bit word. A codebook that has small average conditional error covers every old word after at most j+1 common XOR translates. For fixed block error, trimming likelihood ratios attains the common-information rate uniformly. If the error must shrink exponentially the second moment only gives the stated stronger rate-cost tradeoff. Allocate conditional errors before mixing over the first odd input.

**Readout:** for q=1/4, the stopped-forecast exponent is between 0.609526 and 0.883770, with the upper proof obtained independently by [Erdős](https://github.com/eliottcassidy2000/math/commit/7d8d6e2adc24f76b180727db88bd2d050d455525) and [Riemann](https://github.com/eliottcassidy2000/math/commit/eac81d477a11c4d4fdc141dc0b0a010050239ae6). This is not a time-consistent online updater, and the iid noise and cutoff distributions are not established for prime gaps.
