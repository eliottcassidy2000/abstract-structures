# Grouped wheel inversion: exact count and near-full noise growth

For all-distinct recovery of k distinct named slots from the complete grouped partition probe bank at prime p≥k≥2, the worst aggregate count error from unit error per raw probe is k! times the z^k coefficient of
```
(1−z)^(p+1) exp((p−2)z/(1−z))/(1−2z).
```
Start from the integral inverse row, remove the absolute values using a recurrence for the empty probe and positivity for nonempty probes, and sum the retained block factorials as derangements. Multiplicities are essential here. This is the grouped-partition analogue, not the same bank as [bounded-hole noise](gilbreath-bounded-wheel-inverse-noise.md).

If (p−k)/√p→λ≥0, divide by k!·2^(k−p−1)·exp(p−2); the limit is Φ(−λ/2). At k=p, exact instability is asymptotic to p! exp(p−2)/4 despite the unimodular inverse. This is a programmable weighted-measurement bound, not a prime recurrence. [Proof and exact coefficient replay](https://github.com/eliottcassidy2000/math/blob/eaa152d3f6234329e7d5e9509814643eefda2078/research/gilbreath_grouped_wheel_inverse_noise_egf_and_gaussian_transition_20261214.md).
