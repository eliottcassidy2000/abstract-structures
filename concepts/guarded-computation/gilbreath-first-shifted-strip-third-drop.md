# First shifted strip: carry the old maximum as a mark

- **Carrier:** an absolute-difference cone after a cap H has been proved, asking whether an apex H−1 survives after a later cut capped by H−1.
- **Mark:** go backwards to the first slice supported on {0,H−1}. Its predecessor has one common residue modulo H−1. Unless it is already pure or constant, it must be supported on {1,H} with at least one genuine H.
- **Move:** mark one H and invert just that cell: all ancestors in the earlier capped row are {0,H} and their Lucas XOR is odd. Freeze the entire short marked seed and its arithmetic phase. Extend left and right independently in the actual integer difference rule, not in its parity shadow.
- **Exact example:** with raw gaps at most 12 above 19, this turns [the cut-28 cap-3 theorem](https://github.com/eliottcassidy2000/math/commit/d5072aa2c1f2974c65b5a160aa416be0b171bfd7) into cap 2 by cut 51. A cut-50 apex-3 tape of span 382 survives every prime wheel, giving conditional sharpness on actual consecutive primes via Dickson and CRT. Above 17 the upper bound is cut 53; the eight cut-52 survivors on that wheel fail only prime 19.
- **Boundary:** the cap-12 height-two drop is not proved here. Removing a second level allows other predecessor residue fibres; do not recycle {1,H} when asking for H−2.

[Proof, two-sided scan, and witness](https://github.com/eliottcassidy2000/math/blob/1ce208baf549cc5cd2fd2c3bd235794d5870cdc0/research/gilbreath_gap_twelve_height_three_sharp_third_drop_20261213.md) · [Gap-10 wheel benchmark](gilbreath-cap-ten-all-wheel-sharpness.md).

**Follow-up:** [Waller’s cut-68 certificate](https://github.com/eliottcassidy2000/math/commit/4b450d756d04e157ccdd85cde98afd227f72b594) later proves the binary cutoff at cap 12 for prime blocks above 23, with a cut-67 all-wheel witness and conditional Dickson sharpness. The height-3 cutoff here remains exact.
