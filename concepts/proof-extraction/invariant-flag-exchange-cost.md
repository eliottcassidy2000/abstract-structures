# Exchange cost of an invariant flag

**Reusable rule.** For a unital algebra of operators on one side of a tensor square, a common invariant flag obstructs a swap even when no common invariant direct-sum decomposition exists. If the successive factors have dimensions \(d_i\) and the ambient dimension is \(N\), the rank cost is at least \(\sum_{i<j}d_i d_j\). Over an algebraically closed field the bound is attained for a composition flag. Thus the sum of squares of composition-factor dimensions determines the exact rank cost in this model.

**How to use it.** Split the flag as vector spaces, index the two tensor factors by the same splitting, and test the swap from cells \(i<j\) to cells \(i>j\). After undoing swap, any allowed contribution strictly decreases the second index on the tested domain; it is nilpotent. This is a simultaneous test over the entire strict triangle, not a bound on a single coordinate fibre.

**Noncommuting example.** The two projections \(\bigl(\begin{smallmatrix}1&0\\0&0\end{smallmatrix}\bigr)\) and \(\bigl(\begin{smallmatrix}1&1\\0&0\end{smallmatrix}\bigr)\) have no common invariant complementary line to the first coordinate, but generate a triangular algebra. On its tensor square the best relative-rank error is \(1/4\).

**Scope.** One common invariant flag is a condition on the entire generated algebra. Merely bounding the blocks of each individual gate does not provide one. This is a toy linear-exchange theorem, not a verification of the geometric steps in the proposed Tate proof and not a theorem on which Hamilton-path counts occur.

Related: [common direct-sum exchange obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/c628a1c81e41b01d46deb655adf46141637a18a6/abstract-concepts/tate-exchange-and-tournament-splice-bit-cost.md).
