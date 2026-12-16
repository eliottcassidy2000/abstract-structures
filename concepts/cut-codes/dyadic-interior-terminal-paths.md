# Dyadic interior terminal-path bank

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/bc4e09acce1e77bea78545c0cfb00b986b77f074/research/gilbreath-dyadic-interior-handoff-exact-fixed-fault-price.md). Compare the [all-cut detector](physical-cut-detection-one-lie-petersen.md): here only cuts separating two named terminals matter, since the target is their XOR rather than the zero word.

A physical difference cell at depth 2^j joins its two source bits. With the full-depth cell omitted and 2^m horizontal span, a one-bit handoff survives e wrong and s erased reports exactly when the bank contains D=2e+s+1 edge-disjoint terminal paths. The sharp count is 2, 5, then 5D−6; D>m is impossible. The shortest three paths have 2, 3, 4 reads, and every subsequent path can use a backwards step and only five reads. This conclusion does not require recovering the source word.

Transfer boundary: one dyadic cell is one actual read, but the all-even cap on its source hull must already be certified. Arbitrary pooled XORs, inaccessible apex, narrower source promises, and adaptive budgets are different problems.
