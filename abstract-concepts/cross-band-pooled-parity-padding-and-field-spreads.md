# Cross-band null padding and field-spread naming

[Proof and exact replays](https://github.com/eliottcassidy2000/math/blob/2ea5845a4315849624ff50d7afe1a6757f1ab084/research/cross-band-pooled-parity-heterogeneous-bonus-and-spread.md). Start from the [single-band two-repair card](../concepts/cut-codes/once-only-dual-cut-parity-two-fresh-repairs.md).

**Change the query, not the hidden state.** The nonzero mark still occupies only one band, but a query may XOR its component readings across any bands. At most one output is wrong; no complete query is repeated. With largest band dimension D≥3, exact fixed detection is D+r(D). Adaptive detection is D+3 for equal dimensions, D+2 as soon as there is one smaller band.

**Mechanism:** when the only positive has spent the lie, a single repair must coincide on every live direction with the forbidden old query. The uniform even-code branches leave no spare direction. In a smaller band split the opening code into two even blocks: the positive touches at most one block, so add a nonzero linear functional on the unused block. That makes the old query physically distinct without changing its value on any surviving state.

**Naming versus detecting:** for equal d and 2≤G≤2^d+1 the exact fixed name/recovery cost is 2d+r(2d). Pairwise image sums require dimension 2d, and a field spread attains it. This is a global packing condition, not an additive per-band bill. Here r(k) is least r with 2^r≥k+r+1.

**Transfer test:** show that the cut geometry or arithmetic supplies one independently faultable cross-band report. Computing a XOR by reading each raw operand does not buy this budget.