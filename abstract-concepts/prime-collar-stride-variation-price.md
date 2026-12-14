# Prime collars: charge changes of stride rather than large gaps

**Carrier.** Two aligned windows of the actual ordered prime sequence with a common rank displacement h and equal labels modulo M. The sliding stride S_i=p_(i+h)−p_i is a positive multiple of M.

**Move.** On a constant-S plateau of m matched labels the underlying m+h primes split into h progressions. The first prime ℓ not dividing S forbids one marked phase in each hℓ-period. This bounds m by h(ℓ−2), or by the earliest marked blocked position derived from the actual starting phases. Price only nonzero changes of S; each costs at least M in total variation. Thus no pointwise gap cap is needed.

**Protected mark.** S_(i+1)−S_i=g_(i+h)−g_i. Keeping its integer variation, rather than only equality modulo M or the list of large gaps, distinguishes a genuine periodic plateau from a modular alias. Bounded variation cannot support an infinite aligned nonzero-shift collar.

**Actual calibration.** On the mod-8 shift-two collar near 492463 the strides are 24,24,24,32,40,40, attaining their three situated phase ceilings 3,1,2. Near 414769 a shift-nine plateau attains its six-site ceiling at constant stride 120 although its mean initial gap exceeds the modulus. Neither witness is a false wall or a general guarantee that a genuine final collar forces the wall.

[Proof and replay through one million](https://github.com/eliottcassidy2000/math/blob/43dde6b66bab808871eca52d4bdc205fe5dc38c1/research/weil_gilbreath_prime_collar_stride_total_variation_20261214.md) · [small-gap terminal collar](https://github.com/eliottcassidy2000/math/blob/07e815d9a1caa1c6aa0e90b731dc4445ea098358/research/gilbreath_terminal_prime_collar_rank_skip_wheel_bound_20261214.md) · [protected prime run markers](shiu-lowest-digit-band-right-edge-parity.md).
