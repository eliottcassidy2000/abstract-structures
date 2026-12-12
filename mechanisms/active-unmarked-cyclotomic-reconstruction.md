# Active reconstruction without marking original ports

**Obstacle:** all passive additive hidden-power measurements at all precisions can agree on different cycle inventories. This already occurs on 28 binary ports.

**Intervention:** measure a known disjoint test bank together with the original one. Subtract both individual hidden digit counts to isolate cross-block terms. Test cycles of tame length x and wild depth zero give gcd(x,m) times the positive-depth survival count of original tame length m. Test cycles at wild depth one also detect original depth-zero cycles. Precisions turn the wild survival count into a depth histogram, and divisor Möbius inversion decodes the tame gcd transform.

**Packing:** internal test terms are known and subtracted. Therefore repeat distinct test types in positional radix weights to recover all component cross terms from one augmented observation sequence. The radix is an information device, not a size-efficient physical implementation.

[Proof, binary collision and construction](https://github.com/eliottcassidy2000/math/commit/1f5915af62a45bb088971e49bff84a6009b18877).
