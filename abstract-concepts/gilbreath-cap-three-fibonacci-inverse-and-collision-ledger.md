# Cap-three Gilbreath: the collision ledger and Fibonacci inverse fibers

**Intake.** [The odd-strand test](https://github.com/eliottcassidy2000/math/blob/42bc26d62b1508e5b90c7a9a1b6106b70c8849bf/research/hardy_gilbreath_odd_staircase_strands_20261213.md) identifies the odd parent, and the [curried Pascal atlas](curried-pascal-zero-defect-horizon.md) keeps the missing comparison data. Here both sheets fit into a two-state matrix.

Write a height as p+2h, p,h in {0,1}. The low bit is ordinary binary Pascal. If the child is even (both parents have the same parity), its high bit is the XOR of the parent high bits. If it is odd, the high bit is h_odd·(1−h_even). Equivalently the high bit is *also* ordinary Pascal except for one unordered collision: parents of heights {1,2} add a correction bit to the child. Thus with L=1+S and C_s the collision indicators born at row s,
```
h_r = L^r h_0 + Σ_(s=1)^r L^(r−s) C_s       (over F₂).
```
At a marked apex only the no-carry sites of this ledger matter. This is not independence of the collision indicators; it states exactly what a parity-only witness is missing.

## Exact one-step inverse and maximal loss

Fix an entire input parity row of n bits and a target output row of n−1 heights in {0,1,2,3}. If output parities disagree with the Pascal difference there are no predecessors. Otherwise count high-bit assignments by multiplying 2×2 transfer matrices between consecutive unknown high bits.

- Same input parities: use identity or the swap matrix, according to the output high bit.
- Odd then even input parity, output 1: use the shear J with rows (1,1),(0,1); it forbids just (1,0). For even then odd use Jᵀ.
- Odd then even input parity, output 3: use the singleton matrix with its only 1 at (1,0); for the reverse orientation transpose it.

The sum of entries in the product is the exact predecessor count. In particular the gate for a 3 is a genuine rank-one separator: for any feasible word containing a 3, its two endpoint registers factor after conditioning on that forced neighboring pair. With no 3 all matrices are invertible over the integers, so the aggregate 2×2 endpoint table still has nonzero determinant.

The maximal possible number of predecessors is **F_(n+2)** (F₁=F₂=1). For n≥2 it is attained exactly when the prescribed input parities alternate and the entire output row is 1. Start with endpoint counts (1,1). A swap preserves the two counts; a singleton can only decrease them; and a shear replaces one count by the sum. After k steps the sorted pair is bounded coordinatewise by (F_(k+2),F_(k+1)). If a nonshear ever occurs, its pair is strictly short in at least one coordinate and remains so: either a shear has strictly smaller sum, or a nonshear cannot grow the sum. If every gate is a shear, input parity alternates, hence orientations alternate and each update replaces the smaller count by the sum (initially tied). This attains both Fibonacci bounds.

The result prices what a complete one-cut read forgets even when the low sheet is known. It describes synthetic cap-three strips, not a proof that primes enter one or that their collision ledger vanishes.
