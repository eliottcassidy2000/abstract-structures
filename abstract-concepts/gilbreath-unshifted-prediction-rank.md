# Unshifted lag tables split into opposite-phase determinants

The [dyadic zero-run clock](gilbreath-dyadic-prediction-clock/README.md) and [shifted finite-window Hankel certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/ba6fe344ac2490bd5ddc0aa15cbc3db8668f50e2/abstract-concepts/gilbreath-dyadic-hidden-forecast-rank.md) use translates of a forecast. A different certificate keeps *one unshifted point probability per lag*. At k lags it gives k independent columns, and at a power-of-two k the square table on k zero-run phases is invertible. No prefix of extra zeros inside an observation and no joint-word forecast is needed.

Take the difference of opposite phase rows at each dyadic scale. Lower lags cancel. In the live block the smallest and largest powers of the bias each occupy a different permutation, so the determinant after removing its initial monomial has unit endpoints. A nonzero bias that is not an algebraic unit cannot annul it; in particular all nonzero rational biases in (−1,1) are allowed. The [single-delay spectrum proof](https://github.com/eliottcassidy2000/math/commit/34f8cb22b48a37897eadd3bfe1cc68be169a931f) uses unit endpoints for a different object: a Fourier polynomial of one delay rather than a determinant of the unshifted table.

Independent nonsingular binary reporting noise scales each live column, preserving exact rank. That does not give a practical sample size, and the calculation applies to the model, not actual primes.

[Full proof](https://github.com/eliottcassidy2000/math/blob/08e4460f6759f016baa8c83723cd7e72523c5b93/research/gilbreath-zero-run-unshifted-forecast-matrix-rank.md).
