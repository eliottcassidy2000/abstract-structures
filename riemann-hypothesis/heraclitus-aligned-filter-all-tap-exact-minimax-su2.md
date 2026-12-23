# Exact all-tap aligned phase-response minimax

[Proof and 6,239 exact coefficient controls](https://github.com/eliottcassidy2000/math/commit/16f6f982584866986788ad5f5b3196ec55378359). For normalized nonnegative N-tap K and r∈[0,1], let t=(1−r)/(1+r). Sharp max response min ||(1−rz)K|| = (1+r)t/sin(N arcsin t) if t≤sin(π/(2N)), else 1−r; at r=1 limit 2/N. Symmetric-power SU(2) diagonal matrix coefficients certify positive optimizing taps, alternation gives lower bound even for unrestricted real weights. At λ=5/4, N=29 attains absolute phase floor. Filter theorem only; no new RH threshold or converse pole audit yet.
## Mechanism
The finite rotation character supplies positive Fourier coefficients because its entire eigenphase interval lies strictly in the right half-plane. Real symmetric taps reduce to polynomial alternation after the radial/angular transform. This is a constructive minimax solution, not a claim that arbitrary Chebyshev kernels are positive.
