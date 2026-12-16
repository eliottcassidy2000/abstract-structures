# Recover orientation from two unsigned overlap cards

**Carrier:** the centered multiplication charts on the signed Collatz rails. Consecutive moduli have gcd at most three, so equality on their shared indexed squares means the product has not wrapped in the smaller chart.

**Move:** count the exact Ferrers hyperbola, invert its strictly increasing area to the smaller endpoint, and compare the next overlap. On odd endpoints a repeated minimum records an incoming halving; an increase records an outgoing odd move and reveals the rail sign by its affine offset. Only the minus 1↔2 phase is invisible. One card cannot do this.

**Secondary operation:** opposite modulus charts at the same n differ by an integer shell of size 4(1+tau(2n)); fixed points of swapping the positive factor pairs are exactly n=2k². This is a shell detector, not an invariant along trajectories.

**Boundary:** every fixed set of chart coordinates agrees far up both rails for arbitrarily many steps. No positive-orbit descent bound follows. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/c8329ac2a38fc125d5aca81a970ab535f957f2e0/research/collatz-signed-table-overlap-exact-two-card-reconstruction.md); adjacent [signed offsets](https://github.com/eliottcassidy2000/math/commit/741fb5105ec7faf5c37d860494f2f44556c5080b) and [guarded Ferrers addresses](https://github.com/eliottcassidy2000/math/commit/a2091d94da3c06b1a62f2b3ef3fc401d05f146c6).
