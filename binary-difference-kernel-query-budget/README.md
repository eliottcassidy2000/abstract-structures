# The binary input box changes the relevant query kernel

**Objects.** A family of linear read rows and an unknown input whose coordinates are bits, rather than arbitrary signed weights.

**Invariant.** A fixed bank separates all inputs exactly when its integer kernel has no nonzero vector with entries in {−1,0,1}. Every such vector is the difference of two binary inputs, but arbitrary signed kernel vectors need not have this form. Full rank is sufficient, not necessary. Over a modulus bigger than the largest possible magnitude of each row's ternary sum, the same criterion can be tested by modular elimination.

**Move.** Fix a finite query transcript. In an adaptive decoder branch on actual answers and keep the surviving finite input set, not its linear span. For a fixed bank, row-reduce and enumerate the ternary assignments to the free coordinates; reject any solution whose determined coordinate leaves the ternary alphabet.

**Worked example.** On [balanced split matching reads](https://github.com/eliottcassidy2000/math/blob/47e609319296284b144ad8aecf4c4f5874300b4a/05-knowledge/results/balanced-split-binary-histogram-exact-six-mark-query-budget.md), six marks require nine fixed or eight adaptive reads for binary histograms, versus ten for arbitrary signed weights. At eight marks a rank-25 bank is injective on the 35-bit cube because its kernel misses all nonzero ternary differences.

**Limit.** This is about identifying an entire binary histogram, not one named parity. Entropy supplies a lower bound but need not be sharp; knowing the Smith exponents for unbounded signed input does not determine the binary budget.
