# Common phase and original-source address budget

Two different exact mechanisms replace artificial independent local choices by one physical register. They should not be identified as the same theorem.

## Common phase: weighted crossing charge

- **Objects:** an old integer board and actual right-batch blocker edges, deficits u=2v+e with 0≤e≤h.
- **Operation:** use one offset θ for the parity of floor(log₂ v+θ) on all vertices. Remove a vertex only if its local error interval crosses a dyadic boundary.
- **Preserved:** every surviving physical edge has opposite colors, so weighted cover rounding pays only half the removed weight.
- **Lost:** a lane histogram alone misses which vertices share the phase and which edges are actual; a residue core alone does not measure the batch's physical span.
- **Result:** expected deletion weight is exactly the sum of individual interval-crossing probabilities; narrow span h=o(N) forces o(r₃(N)) LP gap. The follow-up [scale-local AP-free capacities](https://github.com/eliottcassidy2000/each-problem/commit/601c0d3cadeb6c4ba8caefe9a1c40b0c78371393) sharpens the rate. [Proof](https://github.com/eliottcassidy2000/math/commit/52b3a277b769105e287d24b04c14efbe678553de).
- **Next test:** a cheap fractional batch on an actual extremizer; this result alone does not find one.

## Original-source phase: consumed address precision

- **Objects:** one-recharge positive Collatz first-return fibers, labeled (u,T), and k additional low bits at the returned odd coordinate.
- **Operation:** transport the original progression through its affine endpoint map. A step in a fiber increments the returned free coordinate by the odd unit 3^T.
- **Preserved:** physical source count M, complete cycles and leftover s=M mod 2^k in the permuted residue order. Exact TV from a uniform k-bit register is s(2^k−s)/(M2^k), not an independence approximation.
- **Lost:** Haar-uniform conditioning at each new return forgets the already spent original-source precision. At the critical moment bias T is asymptotically uniform up to log₂X, yielding joint TV min(1,k/log₂X)+O(1/log X).
- **Boundary:** this is a finite-source sampling theorem, not a positive-orbit descent argument. [Proof](https://github.com/eliottcassidy2000/math/commit/6f196985853a9e0ad5efcee305caf9fa1edefd12).

## Reusable transfer

The operation is **price a joint register by the physical resolution at which it is actually supplied**. In the first theorem averaging is over a freely chosen phase; in the second it is over existing weighted sources and cannot be chosen anew. Compare the [fixed-fiber ledger](../concepts/fixed-fiber-ledger/README.md), [residue-tree precision](../concepts/residue-tree-precision/README.md), and [October original-source atoms](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/atomic_tail_reset_20261029/ATOMIC.md). The exact obstruction is lost shared input identity, not a generic failure of independence.
