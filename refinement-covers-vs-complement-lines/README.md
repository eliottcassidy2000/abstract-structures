# Refinement covers versus complement lines

**Carrier:** tournament with a marked directed Hamilton path. Collapse each strong component to a block. The reachability opens are suffixes at block boundaries.

**Exact dictionary.** Legal cut sets omit any isolated internal cut (blocks can have sizes 1, 3, 4, ... but not 2). Meet intersects cuts. Join takes their union and fills each gap of length two with its midpoint. The lattice first fails distributivity at size five and grading at size six. It does not reach the discrete topology; its top is the suffix chain.

**Which operation is physical?** A single-tile flip can lift any covering step of a coarsening chain. Complementing all nonpath tiles projects instead to a star: the backward corner closes a Hamiltonian cycle at one endpoint. Every topology-changing complement line gains cyclic triangles while moving toward the indiscrete center, but triangles still vary on topology-preserving lines. Do not concatenate projected edges as if they had a common lift at a specified tournament.

**Method to transfer.** Mark the carrier; write the exact observable and its closure; distinguish the underlying physical generator from a cover of the resulting lattice. Then test distributivity and whether intermediate states really lift compared with a quotient edge.

[Proof and finite census](https://github.com/eliottcassidy2000/math/blob/7c662182c1b3ce93f38e95b0dccca1367c8fe792/05-knowledge/results/tournament-reachability-topology-complement-star-and-refinement-lifts.md) · [Earlier cut-set count](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-4953-every-metagraph-line-joins-a-strong-closed-end-to-an-open-end-whose-cut-set-is-counted-exactly-blue-lines-join-only-eternally-blue-values-fibres-1-3-5-carry-1-n-2-5n-15-lines.md).
