# Cold-word sieve weight is an affine line incidence count

For fixed cold gap signs, preserve the initial even gap 2t and the starting label x. The sieve's local weight is the surviving fraction of pairs (x,t) modulo p, divided by the naive independent density. This is the count of initial states on the two-label transfer which survive that exact signed word, not a count of paths with arbitrary signs.

The averaged one-dimensional singular series is the product of these two-coordinate local weights, with a polylogarithmic error in the sum for each fixed word. For all large p the surviving count is p²−kp+I, where I sums multiplicity minus one over the intersection points of k lines. Triple concurrence lowers I. For the five-label words +++ and +−+, the exact weight ratio is greater than three, despite identical absolute gap changes.

These are exact sieve weights, not an asymptotic count of consecutive prime occurrences or a result uniform in word length.

[Proof](https://github.com/eliottcassidy2000/math/blob/038db7bb4ec1e63fc83f69ddb8535a63ae6740c7/research/weil_gilbreath_exact_cold_word_averaged_singular_series_20261214.md).
