# Sample the bulk instead of the first crossing: an O(r³/log r) upper error

In the unrestricted critical integer carry model,
`L_min(r) ≤ C* r³ + O(r³/log r)`,
with C*=4 log(17)/(π² log(81/64)). This improves the O(r³ log log r/log r) error from [angular interpolation](https://github.com/eliottcassidy2000/abstract-structures/blob/4227b2b6c21d3bc774850f152f883c35d83fec8b/abstract-concepts/principia-critical-carry-angular-slack-log-log-rate.md) and [Shannon's higher-Markov alternative](https://github.com/eliottcassidy2000/math/blob/7dd2a29505da715f4b364b30a11df2894e6433dd/research/shannon-principia-critical-carry-higher-markov-upper-error.md). It is not a pinned-phase result.

Keep the notation of the angular proof. The Chebyshev averaging profile has slack ≥c>0 throughout z≥R=K/η on the physical angular domain 0≤z≤πn, where fixed K is sufficiently large. For η≈A/log r we have 2R<πn. Instead of sampling a narrow strip at the first sign change, sample throughout the **bulk block [R,2R]**.

Let ε be the total weighted slack for p of integral norm one. If ε≥c/2 the desired bound needs no work. Otherwise mass at least 1/2 lies in [0,R], so the normalized test f has supremum ≥2/R² there. On [R,2R] the physical integral density (n/2)sin(z/n) is ≥c₁R, so ∫_[R,2R]|f|≤ε/(cc₁R). Take m=ceil(64R) nodes, one in the middle half of each equal bin in [R,2R]. Each node can be chosen with |f|≤(2m/R)∫_[R,2R]|f|. Spacing is at least R/(2m) times the index difference. For evaluation anywhere in [0,R], every numerator distance is ≤2R, so Lagrange amplification is at most (16e)^(m−1) by summing the two reciprocal factorials. The derivative bound ||f^(m)||≤e^m from the preceding note yields remainder ≤(2eR)^m/m!≤(2e²R/m)^m <1/R² for large R. Thus
`ε ≥ cc₁ (2m)^(-1) (16e)^(-(m−1))`,
which is ≥exp(−O(1/η)). (Only fixed absolute factors matter.)

Take η=A/log r for sufficiently large absolute A, giving δ≥r^(-1/4). The same polynomial grid and smoothing errors are O(r^(-1/2)) and quotient rounding is exponentially small relative to 17^r, so the integer construction with N=ceil(C*(1+3η)r³) goes through unchanged. Sampling the bulk block removes the log(1/η) loss because its length is comparable to the whole extrapolation distance. The quadratic upper-error question remains open.
