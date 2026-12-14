# Dyadic Gilbreath cut as a product noise channel

**Map.** Under fair raw parity and biased full-support divided bits, keep all all-even histories of a dyadic block. Inverting Pascal on the following block gives the old bits XOR independent fresh biased bits, stopped by the first odd input. At a general fixed cut a common triangular transform reduces differences between live histories to XOR translations of independent bits.

**Preserved data.** The all-even forecast block is a scaled tensor of invertible binary channels. For forecast width H≤the dyadic cut, rank is 2^H even though there are 2^H+1 different laws: the already-odd law is the stopped all-zero hypothetical even tape and lies in the linear span. Whole-future KL between live histories is the biased-bit divergence times the sum of 2^(−i−1) over differing decoded offsets. Approximation at a known worst cut takes order 1/ε deterministic register values, not the logarithmic zero-run cost. These prices do not imply a global finite-state model.

**Cross-links.** The [zero-run forecast rank](https://github.com/eliottcassidy2000/abstract-structures/commit/ba6fe344ac2490bd5ddc0aa15cbc3db8668f50e2) uses variation in the phase of the transform, the [sparse audit](https://github.com/eliottcassidy2000/abstract-structures/commit/5de03d17317b35a3843e1d8e206587cb94958250) prices exact defect detection, and the [Rule 30 cut](https://github.com/eliottcassidy2000/math/commit/9c99c493be284a7b5b3895e962bc25838275cb4b) uses a nonlinear count table. No iid condition for actual primes is inferred.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/1ab99d0cf03485bb18eaee25c9085c419e9a335f/research/ramanujan_gilbreath_dyadic_arbitrary_history_channel_20261214.md).
