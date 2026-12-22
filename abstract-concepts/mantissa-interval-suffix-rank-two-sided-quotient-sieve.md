# Real mantissa × p-adic suffix bank: jointly addressed sieve

[Proof and exact replay](https://github.com/eliottcassidy2000/math/commit/5b09f785876ac1e41b0f86e4b7a38bdc3ad1b154): decimal 0/1 square quotients B=n²A excluded for nondecade roots n≤10^16, arbitrary operand lengths. Independent certificate [Hadamard](https://github.com/eliottcassidy2000/math/commit/fc13146f3c83bdcf6e489d2c796083be16edec0f).

The improvement over [the previous zero-return sieve](https://github.com/eliottcassidy2000/math/commit/47cdc90050f267ad6d5d9b7f9bd224fb7d883e56) is integrating rank of a sorted periodic suffix bank into the high-mantissa interval recursion. An exact local binary multiplication test on roots modulo successive powers of 10 gives 84648 surviving residue classes at depth ten. Rank queries discard empty high intervals before refinement, and inverse rank returns actual named integer candidates. A further 20-digit suffix pass reduces 824191 high/low candidates in the range 10^14..10^16 to 87 actual full reverse zero-return searches. All fail; max 5115 states.

Typed transfers:
- [Signed ninth-power meet-in-the-middle verifier](https://github.com/eliottcassidy2000/math/commit/49f4977f0de82c313e872ea681ecebcbe1c09e1a): sorted exact keys and lookup of a complementary shore.
- [Shifted Fermat short CRT intervals](https://github.com/eliottcassidy2000/math/commit/ad5a75b24125d379633c2f393be462634d03b1f9): exact interval addresses instead of presumed independent density.
- [7417 mirrored trace palindrome residue automaton](https://github.com/eliottcassidy2000/math/commit/02f6f85a191f131ff35eb4ac057eb15b47e61e7c): phase register used for physical reconstruction, not a quotient cardinality.
- [Neményi integer quotient census](https://github.com/eliottcassidy2000/math/commit/7c508d5a6f10da818317c5cf5939799125469186): complementary suffix-first enumeration of all normalized multipliers.

This is a finite computer-assisted exclusion with exact arithmetic and no packet-length bound. An unrestricted binary-decimal square quotient theorem is not established. The prime-half-gap tape has the unbounded-zero property, but π has no established analogous property.
