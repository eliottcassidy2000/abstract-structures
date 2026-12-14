# Context-union graph for predecessor-safe suffix repair

The old trusted Rule 90 word is fixed. The decoder learns one older wheel-admissible half-gap (or no prepend); the checksum encoder never sees it. Merge collision constraints across every common legal predecessor before choosing a checksum. A further union hides which raw bit was dropped from the compacted word.

A stationary tail reduces the infinitely many virtual predecessor values to a finite search, with CRT giving arbitrarily large common wheel-admissible values when the tail disagrees. At 56 labels the combined context edges form a triangle even with no loss. At 57 and 58 the exact named-erasure costs are seven and six; the compacted threshold is at least eight at 57 and exactly eight at 58. This prices one older gap and keeps the old trusted window, not the full prime history.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/7eafcf23eb1183b38a0496e7c4a219cc8def049c/research/weil_gilbreath_cap14_one_predecessor_erasure_checksum_20261214.md).
