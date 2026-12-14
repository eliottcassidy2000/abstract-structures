# Directional gap barriers at a marked cone

[Exact certificate and replay](https://github.com/eliottcassidy2000/math/blob/45e37e2d2f838bbedb077b761e8d89e656922f39/research/gilbreath_extremal_two_hot_two_sided_prime_gap_barriers_20261214.md). The four two-hot depth-37 words force a real prime gap of at least 32 within 270,914 forward units when the word occurs in consecutive primes above the wheel. For sufficiently large occurrences a two-sided search reduces the radius to 97,224. The exact wheel certificate is sharp for both objectives, not known sharp for actual primes.

Reusable move: enumerate legal lifts of the marked word, compute the nearest run of blocked sites looking both ways from that *same* lift, then maximize the better distance. This is separate from spacing marked cones, from global hot quotas, and from a bound for other defect shapes or at the prime-3 edge.
