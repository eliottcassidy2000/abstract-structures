# A zero run followed by the first change is an affine-basis witness

A constant-color run of consecutive primes gives a zero half-gap window modulo a prime p. Sliding fixed-width windows through the first subsequent nonzero provides one leading pivot in each coordinate, and the zero window resolves the affine offset. Over a composite modulus, use separate markers for each prime divisor and combine left inverses by CRT. Aligned Pascal rows preserve this local rank via a triangular change of coordinates.

For large putative first failures, fixed short-interval prime markers pack at least a constant times N^(5/12−ε) disjoint full-rank packets into the terminal collar, for any fixed positive ε, width, and modulus. This does not price growing windows, nonlinear carries, or the last mod-3 plateau. [Proof, Maynard input, and examples](https://github.com/eliottcassidy2000/math/blob/27e9a3f871c87df4fb22813bb65ea09615a5edd3/research/heraclitus_gilbreath_collar_local_affine_rank_20261214.md).
