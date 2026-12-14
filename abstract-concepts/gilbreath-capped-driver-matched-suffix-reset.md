# A capped fold bank must first bring the upper height into midpoint range

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/02a185ea13da9ec76f3b5d90a90f6690acc79f5a/research/gilbreath_shared_fold_exact_bounded_driver_reset.md) · [Universal matched suffix test](https://github.com/eliottcassidy2000/abstract-structures/commit/68d3aa20da2ceb4329323fbdf82e0caf42173752)

On the normalized same-parity interval I_d, drivers bounded by C>0 force q=max(0,ceil((d−2C)/C)) preparatory folds before a midpoint reset can finish optimally. During that stage the floor stays at the parity and the ceiling falls by at most C per fold. Using C each time attains it; midpoint folds then exactly halve the number of possibilities, rounding up.

On an actual driver suffix, a fold loses one point per reflected pair of possibilities, namely the smaller number of current heights strictly below and above the driver. In particular a driver e costs at most ceil(e/2) in lost possibilities; a long but low-charge suffix may be incapable of reset. The design bound is not a recipe for selecting drivers in the prime array.
