# The tournament triangle-noise threshold has a parity-dependent second term

Use the exact cut expansion for cyclic-triangle parity on the labelled n-vertex tournament cube. Put c_n = −n log ρ_n, where ρ_n is the noise parameter for which the absolute Walsh mass is 1. Then
```
c_n = 2 log 2 + C_parity/n + o(1/n),
C_odd  = −2 log 2 − 2 log(1 − log 2),
C_even = −4 log 2 − 2 log(1 − log 2).
```
In particular, the second coefficients differ by exactly 2 log 2, and have opposite signs: C_odd ≈ 0.976480, C_even ≈ -0.409815. This sharpens the common first-order limit; it is for triangle parity, not the integer triangle count.

Proof. Let K be Bin(n,1/2) and Z=(2K−n)/sqrt(n). On odd n leave K unrestricted; on even n condition K to be even. At ρ=exp(−c/n), the cut factor is exp(−cn/4+cZ²/4). The exact mass is then
```
exp(n(log 2/2−c/4) − α log 2) E exp(cZ²/4),
α=1/2 on odd n, α=1 on even n.
```
The factor α reflects both the radical rank and the even-shore restriction. Under either law, Z approaches the standard normal: for the parity-conditioned case, flip one fixed bit if the unconditioned vector has odd parity; the result is uniform on the even slice and Z changes by at most 2/sqrt(n). The binomial Hoeffding estimate gives tail bound 2exp(−z²/2), at most doubled after conditioning. Hence exp(cZ²/4) is uniformly integrable whenever c stays in a compact interval below 2, and its expectation converges to (1−c/2)^(-1/2), also along any sequence c converging in that interval.

Now put c=2 log 2+t/n. The log mass tends to −t/4−α log 2−(1/2)log(1−log 2). It is strictly decreasing in c for each n≥3. Evaluating at the zero of the limiting affine function plus and minus an arbitrary positive ε traps n(c_n−2 log 2) at the displayed constant.

Direct numerical replay of the exact binomial sum (n, n(c_n−2 log 2)):
```
100 -0.47091788
101 0.95935058
1000 -0.41621417
1001 0.97458375
10000 -0.41045802
10001 0.97628798
```

Three separate sources of the structure: [Paley dyadic triangle repair](https://github.com/eliottcassidy2000/math/blob/main/research/euclid-paley-parity-triangle-dyadic-gate-repair.md) isolates loss caused by contracting a named mark; [Eulerian cut-Fourier modes](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/tournament_cut_fourier_squares_20261020/README.md) keep the cut rather than counting all frequencies alike; [quadratic Gilbreath Walsh tensors](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-gilbreath-quadratic-prefix-joint-walsh-tensor.md) explain why the support constraint survives even when amplitudes are flat. The point here is that the parity restriction loses one bit of mass while the changed radical restores half a bit.
