# The short marked register has polynomial, not exponential, mixing

For the [wrapped Gamma law of a fixed-success marked register](https://github.com/eliottcassidy2000/math/commit/f0397a2b203f4963699e117164591ee870059dcd), let L be the circle length, r≥1 the fixed integer shape, and F_r(L) the TV distance to uniform. Then
```
F_r(L) ~ L^r/(2 r!) ∫_0^1 |B_r(u)| du       (L↓0),
```
with the usual Bernoulli polynomial B_r. For r=1 the exact curve is
```
F_1(L)=1/(1−exp(−L)) − [1+log(L/(1−exp(−L)))]/L .
```
In particular F_1(L)~L/8 and F_2(L)~L²/(36√3). The degree r comes from r successive geometric waits, unlike the exponential mixing of the wrapped Gaussian arising when the number of successes grows. The order of fixed-r and dense-circle limits matters.

**Proof.** On the unit circle the normalized periodized Gamma density has coefficients (1+2πik/L)^(-r), with k the Fourier index and the plus sign in the forward Fourier transform convention exp(−2πiku). For k≠0 subtract L^r/(2πik)^r; the difference is O_r(L^(r+1)/|k|^(r+1)), absolutely summable for every r≥1. The leading nonconstant Fourier series is −L^r B_r(u)/r!, in L1 also for r=1 (the jump at the end of a period does not affect TV). The uniform bound on the remainder gives the stated equivalent. For r=1 the density on the physical circle is exp(−x)/(1−exp(−L)). It crosses 1/L once, at x=log(L/(1−exp(−L))); integrating the positive excess gives the exact formula. The first two constants follow by integrating |u−1/2| and |u²−u+1/6|. This is a limit of the independent-retention marked register, not a finite-rank actual-prime estimate.
