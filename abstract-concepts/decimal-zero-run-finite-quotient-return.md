# Long constant runs and finite zero-return certificates

**Carrier.** Two eventually adjacent-digit decimal tapes, their bounded integer multiplication carry, and the named carry-zero state. The binary deviations from the digit 6 are literal, not a parity approximation.

**Operation.** Long zero blocks force the marked carry to zero. Two such positions enclosing a nonzero bit supply a finite return packet. Telescoping yields the integer equation mA=B on finite 0/1 decimal words. Conversely independent padded copies of a certified packet with intervening zero blocks construct irrational witnesses and a positive-dimensional family.

**Read.** A shortest path from the first nonzero input transition back to zero decides whether an eligible tape exists, after the baseline check m=1 mod3 and removal of decade factors. This is stronger than membership in the quotient of two Cantor mantissa sets, and stronger than detecting an arbitrary nonzero recurrent component.

**Defect.** A single isolated-bit test misses multi-bit returns: the verified multiplier 1097911 has a finite binary packet even though no finite signed decimal expansion with coefficient set {-1,0,1} exists. Exactly 98 normalized multipliers through 10^7 pass the finite decision.

**Composition.** The same mechanism interacts with [four-mark square carry lanes](https://github.com/eliottcassidy2000/math/commit/73c2956619f5bc774ef085df8caa92164bb9f157): the marked seam is the decisive read; a relaxed periodic component need not close globally. Compare [single broken cyclic tournament seam](https://github.com/eliottcassidy2000/math/commit/fa0f785e784f44ba8851b283f7fe9e2e2d122c0b), [Mersenne mantissa apex rays](https://github.com/eliottcassidy2000/math/commit/328a48e6ce71af7166f4b17907691d8a80050668), and [Irving–Omar/blue-pair endpoint distinction](https://github.com/eliottcassidy2000/math/commit/fa98429e6a0188f9820e04403e888f53d10d397c).

**Scope.** Shiu's actual consecutive-prime strings furnish unbounded zero runs on the prime half-gap parity tape; Dirichlet supplies infinitely many ones. The finite test is necessary for that particular tape, but sufficient only for a tape free to be constructed. This neither proves Gilbreath nor any long constant run assertion for pi.

[Proof, exact integer census and finer mantissa gap](https://github.com/eliottcassidy2000/math/commit/012f8c1dfe0493efb7ac9a0a1359d75ae5c4ea6e).
