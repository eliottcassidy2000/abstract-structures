# Eager completion separates old paths from new marks

- **Carrier:** k positive old path prices, at most s additional subdivision marks, weighted independent parity reads against a shared lie budget.
- **Move:** when an unfinished path fits in the accumulated price plus the surcharge parameter D, close it immediately. This only increases the credit for every other path and cannot spend more pieces than leaving it for later. The affordable closure is deterministic.
- **Read:** only a strict split branches. There are at most s, giving an exact k^s selector up to polynomial overhead. For integer old prices and real placements, the optimal reduced denominator is at most 2^(s+1)−1, independently of k. One original path attains the bound.
- **Reason:** a split is the only step that doubles the affine slope of total filled mass; a closing reset cannot increase that slope. The binding close then gives an arithmetic deadline with bounded affine coefficient.
- **Scope:** this extends the [old-mark geometry](noisy-lucas-runs-shared-subdivision-budget.md) and [unequal two-path diagram](lucas-two-unequal-paths-one-mark-price-diagram.md), not a claim about achievable observation prices on actual prime data.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/ee780c935ec563096d93876a9121ffada1ee6a29/research/weighted-parity-eager-fill-and-mark-denominator.md).
