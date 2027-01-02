# What survives passing from paths to a fractional assignment?

**Domain.** Tournaments on n physical sites. The assignment matrix has arcs and the full diagonal available; both margins must equal one. No rank-one relaxation of these simultaneous constraints is intended.

## Three scales

1. The [odd-cycle formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-002-ocf.md) is exact for integer Hamilton counts. Changing to arbitrary cycle packs including even lengths and omitting their weights changes the observable.
2. [Cycle insertion with two bits per site](https://github.com/eliottcassidy2000/each-problem/blob/b7d0d3fdadca01c7e6223214e5a290eb8c6fb586/research/hamilton-entropy-looped-permanent-and-crossing-ports.md) pays only an exponential factor for this change. A directed cycle can be rotated and inserted intact in a path; nesting the blocks makes their original directed orders decodable. The maximum entry entropy of a doubly stochastic assignment then differs from log H by only O(n). Subtract the same quantity on a marked subboard to price its actual exterior at scale n log n.
3. The [sparse-cut decomposition](https://github.com/eliottcassidy2000/each-problem/blob/da23598544fb91891d0e36d51ae9da72507b08eb/research/sharp-hamilton-entropy-versus-feedback-region.md) controls the sharp asymptotic region of normalized feedback and entropy. Cutting at cheap interfaces and ordering disjoint large pieces has a converse: no such piece can be left with too few paths, since a small reserve connects arbitrary ordered packets of the remaining vertices.

**Failed transfer.** Small edit density does not imply small normalized log H. Even a sublinear number of backwards arcs can support polynomially many choices per exterior site. In particular the difference of two entropy optima cannot generally be replaced by the entropy optimum of the induced exterior. Exact counts fail even sooner: on a directed triangle H=3 while the looped permanent is 2.

**Next test.** The looped permanent and H are multiplicative on ordinal sums. Determine the best universal exponential comparison factor by looking for strong blocks that extremize the per-site logarithmic discrepancy. The triangle already gives a nonzero discrepancy after taking arbitrarily many copies.
