# Gaussian rank budget and quantile trimming

**Carrier.** Two centered Gaussian laws; the reference is one scalar covariance plus a symmetric rank-limited correction, not necessarily diagonal in the true covariance basis.

**Finite comparison.** [Exact reduction](https://github.com/eliottcassidy2000/math/blob/336fe8342d0be19e47e87e0d0d2a8c4d2b72fb43/research/weil-mrb-rank-calibration-exact-spectral-trimming.md) uses inertia counts of the covariance pencils, keeping positive and negative correction ranks separate. Each residual generalized eigenvalue ratio can be moved toward one by adding Gaussian noise while keeping the standard reference fixed. Thus rotations cannot beat a spectral fit that corrects the extreme eigenvalues on each side of the scalar.

**Quantile limit.** For the MRB linear Legendre bank the rescaled covariance spectrum has the logarithmic arcsine quantile, (2\log\sin(\pi u/2)). Its concavity forces the best scalar residual to be the top quantile window, not a symmetric trim about the full mean. The limiting TV is exact for the Gaussian surrogate and a suitably smoothed bank, not for the unsmoothed prime law or the original nonlinear constant.
