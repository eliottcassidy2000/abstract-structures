# Matching samples does not glue an integer shelf

The [false endpoint merger](https://github.com/eliottcassidy2000/math/commit/ad469d3a58b5ce575b1f625741417ca346989a44) can hide up to half the original shelf even when the endpoints agree. More generally m evenly spaced integer samples of one parity can all be sent to zero in exactly 1+ceil(log2 m) folds while the values between them retain the full distance to the sample lattice. For spacing d, the maximal hidden excess on that parity shelf is 2 floor(d/4).

For m sufficiently separated samples, exactly m folds can instead be necessary. Unwinding a zero gives a signed sum of the common drivers. Too few drivers force a small-coefficient row relation in the sign matrix; well-separated powers forbid that relation. Midpoint pair-merging gives the matching upper bound. This is about the marked sample coordinates, not how many sample answers agree. The comparison is realizable with positive integer gap rows, not necessarily prime gaps.

[Proof and exact clock checks](https://github.com/eliottcassidy2000/math/blob/8ee1cf947ebd9ac8160b5e8255add6ac34345449/research/gilbreath_probe_geometry_exact_zero_deadlines_20261213.md).
