# Negabinary carry realizes an interval of cyclic Smith obstructions

[Proof and construction](https://github.com/eliottcassidy2000/math/blob/4c92bdb8b97eb26596c9d31b951a82985d4fe227/research/deck-orientation-all-dimensions-from-eight-negabinary-period.md).

**Operation.** Use two copies of a state so that a 0–1 relation can add them, and move the new copy to the opposite sign. Unit pivots produce successive powers of −2 while all entries of the relation matrix stay 0 or 1. A final digit row selects the desired integer q. This makes a binary matrix with cyclic Smith cokernel of order q, using order at most twice its negabinary word length.

**Why an interval matters.** The least common multiple of all integers in the positive digit interval is far larger than its largest member. In the deck orientation model this beats the quadratic repair cutoff in every large dimension. Small Smith tables bridge sizes eight through fifteen, so the lower-sheet period itself gives all universal scales from eight onward. This computes a rule for the scale spectrum, not its period numerically in every dimension.

**Connections.** [Signed-height extrema](https://github.com/eliottcassidy2000/math/commit/cfb8f389c74e9c61bdc416d7790bda80fa675481), [named Zeckendorf carry wraps](https://github.com/eliottcassidy2000/math/commit/e655a6867bc6ac66f9df8642d87906df2296c4da), and the [inward repair cost](./deck-stock-lattice-inward-residue-repair.md). A single large cyclic obstruction and a stock of all nearby obstructions serve different purposes.
