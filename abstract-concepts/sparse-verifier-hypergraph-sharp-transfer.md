# Which overlapping block tests preserve a full verifier?

The [uniform-radius sparse join](https://github.com/eliottcassidy2000/math/blob/19d3b17e425e3ebc482b08b21d676a43fb04708f/research/singleton-sparse-join-sharp-radius-defect-threshold.md) need not install a full Hamming ball of block changes. An arbitrary coalition hypergraph has a sharp integer transfer formula. This is a theorem about individual covers of repeatable verifier banks, not about fixed Rule 30 offsets.

Partition probes into r disjoint blocks. Each local support family is closed under complement within its block. Choose one base support per block. Given a coalition family H, install every change of supports inside a coalition E in H, leaving the others at base, and install the complements. Allow a coalition to make no change. Assume every block belongs to at least one coalition.

For b a nonnegative integer put
```
M_H(b) = max sum_i u_i,
         u_i nonnegative integers, sum_(i in E) u_i <= b for every E in H.
```
For any cover of cost 2k+D, the largest possible shortfall at a full-product support, over local banks and choices of k, is exactly
```
M_H(floor(D/2)) − floor(D/2).
```

**Upper bound.** Between the base and complementary base choose the lighter; its weight is k+a with a≤floor(D/2). At block i let u_i be the excess of that block's chosen base over its smallest support. Every coalition can make all its blocks simultaneously minimal, so its total u-weight is at most a. The full-product minimum is therefore at least k+a−M_H(a). The function M_H(b)−b is nondecreasing: from a maximizer at b, adding one to any coordinate is feasible at b+1.

**Sharpness.** At b=floor(D/2) take maximizing u. Give block i four coordinates with multiplicities (0,h_i,h_i−u_i,u_i), where h_i>u_i, and supports {1,2}, {1,3} and their complements. Their weights are h_i,h_i−u_i,h_i,h_i+u_i. If D is odd add one to coordinate 4 in one block. This leaves the local minimum and base unchanged and increases its maximum by one. With H0=sum h_i and k=H0−b, total cost is 2k+D. Every installed support and complement weighs at least k by the coalition inequalities. The full-product minimum is H0−sum u_i, producing the claimed exact shortfall.

## First failure and covering designs

Let g be the smallest size of a subset of blocks not contained in any installed coalition; g is infinite if the full coalition is installed. Then **the first possible defect at which a cover fails to transfer is 2(g−1)**. Indeed if b<g−1 and the total u-weight exceeds b, choose b+1 units from u, with repetitions allowed at a block. Their distinct labels occupy at most b+1<g blocks and fit in one coalition, a contradiction. At b=g−1 the indicator of a smallest omitted set has total g and meets every constraint.

Consequently preserving every cover through defect D requires and suffices to install a family covering every s-set of blocks, where s=min(r,floor(D/2)+1). With a cap on the size of coalitions this is an ordinary covering-design problem, though coalition count and actual number of installed supports are different objectives. In the seven-block Fano example the seven lines cover every pair; a non-line triple yields first failure at defect 4, independently of the blocks' internal labels.

For the full set of s-coalitions, M_H(b)=(r−s)floor(b/s)+b: the s largest entries sum to at most b, and the remaining entries are each at most floor(b/s); equality comes from nearly uniform weights with the remainder placed at one coordinate. More generally the asymptotic rate M_H(b)/b converges to the fractional covering number of H, by LP duality and rounding a scaled fractional optimizer coordinatewise down, losing less than r. The integer first-failure test depends on missing coalitions, not just this fractional number. This parallels the [marked overlap principle](https://github.com/eliottcassidy2000/abstract-structures/blob/672790260fe6ae264ea8976b2dfe3aec1f54105e/abstract-concepts/singleton-semigroup-bounded-edit-description-lower-bound.md): which subsets are read can matter even when the total read budget looks the same.

## Exact Fano budget at every defect

Write b=3a+j, j=0,1,2. Then the Fano-line bank has M_H(b)=7a+c_j with (c_0,c_1,c_2)=(0,1,4). The upper bound from summing all seven line tests is floor(7b/3), exact for j=0 and j=2: use the constant a, plus for j=2 the indicator of the four points off one line. For j=1, that upper bound would give weight W=7a+2. The seven line slacks then sum to 7b−3W=1, a single line of slack one. Summing the three line weights through a point p gives W+2u_p, because every other point occurs once. This sum would be 3b−1 on the slack line and 3b off it, impossible because the parity must be W throughout. The next lower bound is attained by adding one unit on top of the constant a.

This gives a genuine integer modulo-three correction to the fractional bound. The independently obtained [general hypergraph reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/e50e6baa42ab2fe11dd8d201c51b10c030b16cbc/abstract-concepts/singleton-sparse-join-hypergraph-exact-deficit.md) agrees on the sharp packing formula.
