# Marked height driver: pair reset versus interval reset

**Carrier.** The [cap-three K4 driver](https://github.com/eliottcassidy2000/math/commit/6d944c042397a425704c0f570272df763e7c5ad6) coalesces a same-parity pair on a midpoint hit. The [recurrent-driver obstruction](https://github.com/eliottcassidy2000/math/commit/1bca3f2487fb16619bce32cef0b60329cebd36ac) says mere recurrence of all heights still need not hit the marked midpoint.

**Clock dictionary.** For a prescribed uniform independent driver at cap H, a pair waits a geometric time of mean H+1. Resetting an entire interval to one possible height per parity instead takes (H+1)e_H on average; from an interval of width d the recursion for e_d just counts the two fold arms. The factor e_H tends to a constant between 2.33619 and 2.33670. Against that random benchmark the optimal designed midpoint schedule resets in exactly ceil(log2 H) folds. At cap three these are respectively 4, 6, and 2 ticks.

**Lost information.** Endpoints of a parity fibre can merge while an interior candidate survives. Track all possible values by tracking the exact image interval, not by applying the two-point reset test to its endpoints. Uniform-drive times are synthetic, and a reset forgets initial height; it does not certify that the resulting prime wall stays binary.

[Proof and interval replay](https://github.com/eliottcassidy2000/math/blob/178dee1945fae447e0b00339dc2c243ceb514802/research/gilbreath_marked_driver_optimal_reset_and_uniform_clock_20261213.md).
