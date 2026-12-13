# Quadratic Pascal marks: the graph rank gives the exact pulse budget

**Source moves.** Combine [marked sunflower pulses](pascal-marked-sunflower-pulse-budget.md) with [curried Pascal horizons](curried-pascal-zero-defect-horizon.md) and the atlas's [marked matrix halves](../concepts/marked-binary-matrix-halves/README.md). Instead of recording how many pairs overlap, keep their alternating binary adjacency matrix.

## Exact full dyadic block

Take a certified binary strip (b_0,\ldots,b_{2^m-1}), in units of its nonzero height. In the subset order on the m address bits, suppose its maximal marked addresses are exactly the edges of a nonempty simple graph G. An input address can be marked only if it is an edge, an endpoint singleton, or zero. First allow all singleton and zero addresses (so for the literal maximal-set statement, take G on its active coordinates, with other bits free in the *time* cube). Write A for the adjacency matrix of G over F₂ and r for its rank. There are exactly
```
2^(m-1) - 2^(m-r/2-1)
```
pulses in the best possible lower-mark assignment. Exactly 2^r allowed assignments attain the minimum. The count 2^r also holds when isolated coordinates are forbidden as singleton source marks: permitting a nonzero term in any such coordinate just balances the whole cube. The formula for the minimum is equivalently (2^m-2^(m-r/2))/2.

**Proof.** Lucas / the Pascal rule reads the left endpoint at time t as the truth value q(x)+a·x+c, where x lists the bits of t and q=Σ_{ij∈G} x_i x_j. Set W(a)=Σ_x (−1)^(q(x)+a·x). Squaring, substitute y=x+h in the second copy. The sum over x vanishes unless Ah=0, so W(a)^2=2^m Σ_{h∈ker A}(−1)^(q(h)+a·h). The restriction of q to ker A is linear because its polarization is A. The final sum is 2^(m−r) if a restricts to q there and zero otherwise. That condition has 2^r solutions. For each, exactly one constant c makes its nonzero Walsh coefficient positive, minimizing the weight. Rank is even because A is alternating.

**64-slot test.** Pair marks of rank 2, 4 and 6 force 16, 24 and 28 pulses respectively. The same three edges and the same single-mark bound 16 can therefore have different joint strength: the three-edge star (addresses 3, 5, 9) has rank 2; the four-vertex path (3, 6, 12) has rank 4. Unused high time bits simply repeat the smaller table. Disjoint two-bit petals give G a disjoint matching and agree with the sunflower formula. The adjacency matrix is also the mod-2 arc-reversal mask of a pair of labeled tournaments; the pulse formula depends on its alternating rank, not its edge count or the isomorphism type of either board separately.

## Why a general prefix has a seam

On a dyadic prefix interval we can restrict x to its free low bits and apply the same rank bound to the corresponding principal submatrix (terms through fixed high bits become affine). For a nondyadic horizon the resulting block bounds can be added, but need not be jointly sharp: the same a and c occur in all blocks. Take the one pair address 5 and horizon t=0,...,5. On 0,...,3 the quadratic x₀x₂ is zero, and on 4,5 it is x₀. Either block separately can be made pulse-free, but not both. If the first block has no pulse, the second has one; a zero affine correction attains the global minimum one. This is a small obstruction to minimizing each curried block independently.

**Check.** Exhausted all 1,099 graphs on bit widths 1 through 5 (including the empty graph as a direct degenerate test). For each graph computed binary Gaussian rank and directly counted truth-table weights over every affine correction. The minimum and number of minimizers matched throughout.

**Boundary.** This is conditional on a strip already certified binary; it neither certifies that input nor establishes the occurrence or exclusion of an actual prime-gap pattern. [Chase–Hunter–Tao](https://arxiv.org/html/2607.08712v1) treat the distinct problem of reaching and controlling such strips.
