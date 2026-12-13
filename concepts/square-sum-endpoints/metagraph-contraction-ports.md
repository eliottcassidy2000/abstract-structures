# Edge contractions: which marked paths can be lifted back?

| Object | Seam forgotten | Exact inverse |
|---|---|---|
| Directed Hamilton tile | Cut of one directed cycle | Every cut survives, modulo the cycle stabilizer. Nonclosing words are isolated under oriented one-edge exchange. |
| Graceful tree | Side of the forced maximum-length edge | Complementary-length port groups are independent. A feasible labeled tree has 2^k lifts. An interior path has at most one lift. |
| Square-sum path | Order of the two vertices of a contracted square edge | Both orders survive exactly at a two-page edge with the two selected common neighbors. The first actual ambiguous Hamilton seam is {3,78} in Q_118. |

This complements [Euler’s joint selector test](five-tiling-fiber-graceful-square-read.md), which keeps the labels on the same four vertices and tests an intersection of valid paths, rather than deleting a seam. The distinction is important: path counts for each constraint separately do not determine the intersection, and a quotient path can likewise conceal different lifts. The appropriate recursive state is a directed cut, a complementary-color port, or a square-sum port, respectively. [All-order proofs and the sharp 118 replay on math/main](https://github.com/eliottcassidy2000/math/blob/ac68690b63eaee4da8683028a52d03b64c0f8000/research/metagraph_spanning_path_fibers_and_contraction_ports_20261213.md).
