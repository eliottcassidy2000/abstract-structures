# Closed separation constant for the whole cap-two forecast

[Proof and checks](https://github.com/eliottcassidy2000/math/blob/f79f5182b0e00fea0ffb5a3fe9e5353cc9bc34f1/research/gilbreath_full_future_phase_exact_separation_constant_20261214.md) · [Exact first-odd decomposition](https://github.com/eliottcassidy2000/abstract-structures/commit/fe5e081065e3ede08592b324ac68a6cb6ec8b35f).

**Object:** the forecast law after a zero run, for iid cap-two heights with fair parity and divided-bit bias q. Let s be the lowest set bit of the difference between two run lengths.

**Move:** stop at the first odd input, invert the Pascal chart on the preceding bits, thin the resulting geometric length by the bits that choose a flip, and read the sign of a biased simple walk stopped at that thinned time.

**Exact observable:** whole-future TV has leading coefficient C(q)=q|1−2q|/sqrt((1+q)^2−4q³(1−q)) times 2^(−s), with absolute error at most 2^(−2s−1). At q=1/4 the coefficient is 1/sqrt(97). A dyadic shift gives an exact whole-future Hellinger computation by a 2-state transfer on each stride-s chain. This narrows the certified forecast-register error interval without making exact rank approximate rank.

**Lost information:** all probabilities are for an iid tape conditioned on an observed zero run. This says neither that the input model applies to prime gaps nor that arbitrary histories can be compressed with the same cost.
