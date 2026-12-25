# Native hidden carry in the adjacent Collatz highway (S332)

Proof: https://github.com/eliottcassidy2000/each-problem/commit/9e2093a2a4d070c32b1efb8182fb12a584a71b2a

Exactly factor the normalized prefix key into prefix register + branch register + one carry bit. The suffix key loses that bit only when its modulus exactly equals the prefix place value. Partition 88-bit keys by top bits, retaining the exact cyclic successor, and scan 66⁴ prefix/suffix keys instead of 66⁸ concatenations. Eight-block minimum 61133066502094796071475305744126276602, checked by actual shortcut pair trajectories. Seven-block minimum agrees independently with [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/048ab3c89cca4a2aa9c378a3e4521617aa398f40). No infinite positive membership or ordinary Collatz conclusion.

Typed links: [paired tiling levels](https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18) → split joint chart; [A000568 peel](https://github.com/eliottcassidy2000/math/commit/51c8eda68870437eb7ece2076ba282be9decc40f) → core plus exact streamed extension; [unbounded clearing window](https://github.com/eliottcassidy2000/math/commit/785111d4cf8ee25e8154b757510e396426cbaf2c) → finite minimum not all-depth exclusion.
