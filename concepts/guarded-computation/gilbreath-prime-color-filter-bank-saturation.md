# A bank of color reads can see what every read alone can miss

- **Carrier:** a binary tape with arbitrarily long monochrome runs of both colors, split into interleaved lanes.
- **Mark:** keep the lane and time shift of every read; for dyadic Pascal phases the observed shift becomes one plus the source shift.
- **Move:** in the polynomial row space of the read bank, allow cancellation of common powers of one plus shift. Then specialize the shift to one. This is local row saturation, not rank of the original specialized matrix.
- **Read:** the bank forces a nonperiodic output exactly when a saturated row has odd weight at specialization. Otherwise one tape with both kinds of long runs kills all its outputs at once.
- **Small check:** the reads u+v and Su+v can each vanish, but their XOR is the forward difference of u, which must be nonperiodic. This is cancellation across two reads, not just removing repeated factors from one.
- **Boundary:** this gives qualitative parity recurrence only, not positive density or bounded gaps. See the [zero-density counterexample](https://github.com/eliottcassidy2000/abstract-structures/commit/8bf818e253def98419b7f8aab08a359ba214ad72) and [what a genuine wall's arrangement controls](gilbreath-periodic-wall-sharp-cooling-rate.md).

[Proof, dyadic phase dictionary, and 4,096 exact checks](https://github.com/eliottcassidy2000/math/blob/d0714437f3139e2bb1ae2bad530e209126c6cc53/research/gilbreath_prime_color_filter_bank_saturation_20261213.md).
