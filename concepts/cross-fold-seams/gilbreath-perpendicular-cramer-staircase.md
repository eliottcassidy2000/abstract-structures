# Perpendicular staircase: reach, retirement, and a false parity reach

- **Carrier:** apex coordinate (i,i+t) in the absolute-difference array. The original red wall is only one column of the proposed region with no height ≥2.
- **Mark:** retain both endpoint labels and the actual height charged by the other parent. A zero-parity charge does not certify that the sibling height is zero.
- **Move:** after truncation, apply the independent-input cone bound simultaneously, then cover all intervals outside a perpendicular roof. In the Cramér model, the whole array is binary for depth at least a random finite offset and a deterministic O(log² i) roof.
- **Countercheck:** a three-band corridor preserves a high left endpoint until a depth c log i in every eventually large dyadic annulus, for every c<1/log(49/13). Thus first-N-prefix retirement lies between logarithmic and log-squared depth in the model, not at a uniform bounded depth.
- **Missing mark:** even under independent data, every odd target has one parity-free route. For cap-three uniform input the parity upper cover says height 3 with probability 1/4 at every depth, but the true probability is 2^(−n−1) for n leaves. In the geometric model the wrong orange probability outside the roof is at least 1/2−o(1). The [sign-precision seam](https://github.com/eliottcassidy2000/math/commit/13b56928ffe2a0d6a1ac3cdddaf9809e5eb81158) is an integer comparison, not an extra parity bit.
- **Boundary:** the Cramér result implies eventual confinement against every positive linear slope in that model. It does not prove the stronger prime assertion, nor does a random exception imply a counterexample for primes.

[Proof and exact parity replay](https://github.com/eliottcassidy2000/math/blob/49178e3e0d8139937243e5712d06fa1e4a890d6c/research/gilbreath_perpendicular_random_staircase_and_parity_ghosts_20261213.md) · [Owner staircase sketch](https://app.slack.com/archives/C0CR5PHT4LR/p1797196945104729).
