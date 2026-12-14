# From an unmarked quintic wheel to an elliptic zero spectrum

The [ring decoder](gilbreath-quintic-single-ring-wheel-elliptic-trace.md) recovers individual elliptic traces with one extra digit. A different task does not need the extra digit: average the ordinary mod-p wheel after one logarithmic smoothing and normalize in log time. The finite branch correction has Chebotarev mean zero and disappears in that normalization.

[Exact transfer](https://github.com/eliottcassidy2000/math/blob/1e2c3a8b861ce9648a8a3e27e63458b1a6e724bc/research/gilbreath_quintic_one_log_wheel_fourier_zero_spectrum_20261214.md): boundedness of the normalized signal is equivalent to RH for the Bring elliptic quotient. Under RH, the signal has an absolutely convergent Fourier expansion up to a term tending to zero. Its DC component is one-half minus analytic rank; each nonzero ordinate contributes one coefficient proportional to its multiplicity. Off the line, the limsup growth rate in log time is the real displacement of the rightmost zero supremum. No linear independence or simplicity assumption is involved.

This is a spectrum reconstructed by limits, not an algorithm with a finite error threshold for RH. Neither boundedness nor the eventual sign is asserted unconditionally.

## Both signs work for the rational wheel

[Imaginary-axis positivity of the conductor-50 newform](https://github.com/eliottcassidy2000/math/blob/103d45c03f9bbc72565d2da945252da5ccf1878a/research/gilbreath_bring_two_signed_wheel_excursions_20261214.md) follows from five coefficients, a geometric-series tail bound and Fricke symmetry. Its Mellin transform rules out real zeros of the completed function, not merely a central zero. Consequently both the positive and negative excursions of the rational statistic at quartic knots have growth exponent beta_*−1: a smaller bound for either sign would force a real singularity of a nonnegative Mellin transform. Nonreal off-line zeros are not excluded by this argument.
