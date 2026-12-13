# Robust reachability tower and marked complement lines

**Object.** A tournament on a fixed marked set, optionally with a directed Hamiltonian spine from a to b.

**Operation.** At robustness k, keep reachability that survives deletion of any fewer than k arcs. Upward-closed sets of this preorder form a nested chain of topologies. Level zero is indiscrete and sufficiently high levels are discrete. A blue or black line complements all nonspine comparisons.

**Exact read and inverse.** If λ(x,y) is the largest surviving robustness level, then λ(x,y)−λ(y,x)=d_x−d_y. Thus the tower is equivalent to the labeled score vector, not merely to the triangle count or the strong-component partition. Cut sizes are Σ_{v∈S}d_v−binom(|S|,2), which is the inverse construction.

**Geometry.** Compare the second endpoint of a line to the converse of the first. Every threshold changes by at most one, and the two spine endpoint thresholds change by +1 and −1. The signed separation of those two change levels is exactly the triangle flux. The shortest marked physical lift of the topological change costs the directed distance along the original tournament from the first spine endpoint to the last. That cost can be n−1.

**Information lost.** The score vector, and therefore the tower, does not identify line multiplicity, individual arc edits, or Hamilton-path counts. Paley(7) and the seven-vertex carousel have the same tower but different Hamilton-path counts.

**Repair / next test.** Add an endpoint-marked directed-path statistic, not more thresholds of the same cut data. Compare it against independently known arc-flip Hamilton recurrences before discarding the spine.

**Status.** Exact all-order cut proof and finite replay in [math/main](https://github.com/eliottcassidy2000/math/commit/ec3c82a3eb971c10488154455b04d0bdf7946ed8). This is distinct from the [ordinary reachability star](reachability-star-and-cut-geodesics.md), which observes the first threshold only.
