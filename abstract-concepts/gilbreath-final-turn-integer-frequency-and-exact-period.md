# Counting constant-row words by exact periods

The [integer inverse and descent weights](gilbreath-endpoint-deck-exact-winner-capacity.md) give weights w_r=binom(n,r+1)D_r, with D_r the exact descent count. Translation and slack add two weights of one. The interval count on [1,P] has minimal quasiperiod lcm(w_0,...,w_k): the generating function has a monomial numerator and no cancellation of its root-of-unity poles. Its leading coefficient is 1/((k+2)! product w_r).

With k strict constant rows and both directions present, a single switch at the last row gives entrywise smallest weights among mixed words. It is most frequent at every integer cutoff and has 1/k of the pure-word leading volume. This is an interval count, not a theorem for the prime sieve.

[Proof](https://github.com/eliottcassidy2000/math/blob/9b4d77b7a1ecd8641b68d6778247e0b63cc7b3de/05-knowledge/results/shannon_gilbreath_rare_turn_exact_period_and_frequency_20261214.md).