# Dyadic Pell projection with an odd-multiplier collision register

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/1fabac9de4f64f32a4ba73e3f71effe684a6e358/research/erdos935-dyadic-projection-with-exact-collision-register.md).

Project j=d w to its dyadic base d. The scalar base q_(4d) alone does not determine which prime powers survive. The exact correction is the restriction of the valuation vector of w to the primes dividing the base: at each such prime its valuation is added, by odd-exponent LTE. The supports, not just the aggregate Jacobi symbol, are retained.

If that correction vanishes, the possible sole odd kernel prime and its depth both descend, preserving the exact powerful fraction. Fixed-twist finiteness then transfers the collision-free finiteness problem to the pure dyadic family. For a prime odd part, a nonzero correction can sit only at one of at most two named primes per base, giving O(log log X) collision candidates as starts up to X. This does not resolve the dyadic or composite-odd-part cases of the twice-prime rail, and the rail is a restriction of #935.
