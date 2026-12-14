# Separate a signed convolution by perturbing one side

A signed star's curvature is a product of two residual histograms, with one orientation reversed. Appending a known largest sheet to the positive side adds its subset-sum polynomial to that factor and leaves the negative factor alone. A ratio cancels the common factor. Taylor peeling then recovers each positive sheet, including its maximum; a negative-tail reading finishes the other side. No prior rank is needed.

There is a flag-only variant with controls below and above the old bank. The lower insertion isolates the untouched factor mod 2; the upper insertion recovers the total of the changed side. One exact tail fixes the remaining total. This variant requires the untouched class not to be a singleton, since a singleton erases its whole parity histogram.

[Proof and coefficient checks](https://github.com/eliottcassidy2000/math/blob/7fc2521dfb3a19fb7762f7f874ba3540428dc3e7/research/mixed_prime_signed_star_rank_blind_two_curve_tomography_20261214.md) · [Signed residual histograms](signed-residual-histogram-full-denominator.md).
