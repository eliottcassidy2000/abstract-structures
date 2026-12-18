# Two ternary reads can reset a fold, but not every two-fold ledger

**Carrier.** A moving nonnegative integer (x) with a named deterministic driver (a), updated by $x\mapsto |x-a|$. Think of the right edge of a difference triangle with its exterior held fixed.

**Read and reset.** If the desired negative branch has output (v), readings just before and after the fold modulo (M) rule out the positive branch iff $2v\not\equiv0\pmod M$. When ruled out, the exact image is ([0,a]\cap(v+M\mathbb Z)). A singleton is a reset. At (M=3), a negative fold with output 1 or 2 and (a<v+3) therefore resets. Modulo 2 no branch separation is possible; the Pascal/Rule 90 transport is linear and loses this sign. The [prime-prefix proof and replay](https://github.com/eliottcassidy2000/math/blob/88c294913f04ed07f202250578aa4218d06816cd/research/gilbreath-two-ternary-terminal-reads-sharp-row-128.md) verify a reset through ten million and a sharp finite last-read depth.

**Small obstruction to composition.** With drivers 8 and 6, the true trace is $0\to8\to2$. Modulo 3, every pair of the three rows can pass while the last integer is wrong:

| Rows read | Replacement trace |
|---|---|
| 0, 1 | $3\to5\to1$ |
| 0, 2 | $9\to1\to5$ |
| 1, 2 | $19\to11\to5$ |

Reading all three works. The first two force a negative fold and restrict the first output to 8, 5, or 2. The second fold sends those to 2, 1, or 4, and the third read retains only 2. The algebraic carrier is essentially the same as the [residue-tree precision ledger](../concepts/residue-tree-precision/README.md), but composing two necessary branch tests is not the same as having a single reset. The example is a synthetic integer trace, not a leading prime prefix.

**Proof target.** Establish a supply of small named negative folds on actual right edges, rather than inferring single-gate resets from eventual coalescence of a fully observed progression. Neither reset nor coalescence determines the genuine apex without a separate height argument.
