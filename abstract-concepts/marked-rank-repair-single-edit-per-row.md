# A marked rank certificate never needs two edits in one row

**Objects.** Named rows, independently editable cells with nonnegative prices, and the requirement to achieve full row rank. Lattice example: fixed local divisibilities leave marked free entries after target normalization. Binary example: encode each possible editable cell by its own arc in a marked tournament cross-block.

**Operation.** Replace each row by its bank of candidates: unchanged or edited at exactly one allowed cell. Expand a nonzero minor multilinearly by rows. A surviving term identifies one candidate per row, using only originally changed cells and no greater cost. The cheapest combination is a weighted intersection of the row-partition and linear matroids. For the cost model one can keep just a cheapest nonzero change at each cell, even when several values are permitted.

**Exact boundary.** This is a rank certificate, not simultaneous preservation of several unrelated minors or of an entire signed matrix; the same term need not witness all the requirements. For one nonvanishing minor it does not require any Ferrers ordering. Counting successful lifts, in contrast, uses a nested free-coordinate flag in the simple closed-form calculation.

[Proof and optimizer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/587930d60843474717dcc5bcb49eb1ffdf9580c9/research/hadamard-smith-cheapest-marked-repair.md) · [fixed-precision local rank distribution](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5df42ed938a81f8713eb4ab66323ebaeb592cf52/research/hadamard-fixed-jet-smith-gluing-rank-law.md). Neither claim gives Frobenius descent.
