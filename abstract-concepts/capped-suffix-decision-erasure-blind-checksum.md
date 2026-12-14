# Capped suffix decisions under erasure

The deepest cap-14, mode-2 retained Rule 90 windows have exact one-bit-erasure tap budgets **three at 58 labels and six at 57** when the output is the successor decision plus the earlier hot-address set of the displayed suffix. The checksum may use one fixed truth table on the compacted surviving word; this is stronger than merely permitting one table per known erasure. The decoder may still know the erasure index.

At 58 labels use taps 43, 84, 127 (index 3i+b). Every relevant pair becomes 11 against a different two-bit word after deletion, so use AND. At 57 use the proof's common projected-graph coloring. A union graph implements the requirement that identical compacted words receive identical checksum bits even across different erasure indices.

Exact replay also gives cheaper circuitry when the erased index is available to the checksum: at 58 use the XOR supported on {84} or {0,68}, whichever is intact; at 57 use one of the two disjoint separating triplets {1,49,166} and {0,21,165}. These use the same optimal tap counts. In contrast an erased-index-blind XOR cannot work at the three-tap minimum: a single-coordinate XOR would need two taps that separate all six pairs, and XOR of the two survivors would require the three pairwise sums of column-signature vectors to equal the same nonzero vector, which is impossible.

The output is suffix-only and the carrier is an admissible shape census, not genuine prime occurrences. The nearby [predecessor counterexample](https://github.com/eliottcassidy2000/math/blob/78faee0589e7900dc1eb0452d3b53a432535c10c/research/gilbreath_cap14_suffix_hazard_predecessor_transport_20261214.md) shows why it cannot be promoted automatically to a full-history observer.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/949153486c4c2683cc48e033b111cd1c7ff0b015/research/weil_gilbreath_cap14_erasure_blind_suffix_decision_20261214.md).
