# Unsigned rectangle fault distance beyond the four-by-four board

Write M(X) for the unsigned rectangle-sum array on K_(m,n), indexed by a row pair and a column pair. Hamming distance means minimum nonzero support in the image, so it does not count gauges as errors. This extends the [exceptional four-by-four computation](https://github.com/eliottcassidy2000/math/blob/c15d6823b046364ad9026e4e74e228e4859533e8/research/k44-rectangle-perimeter-lattice-seam-and-fault-distance.md).

* If both m,n≥5, every nontrivial abelian coefficient group gives exact distance (m−1)(n−1).
* For m=4, n≥5, the distance is 3(n−1) if every coefficient is killed by 2, and 2(n−1) otherwise. Thus one four-point shore still detects the binary-versus-integral distinction, but the special mod-4 intermediate regime requires two four-point shores.
* If both m,n≥6, every lightest nonzero rectangle report is the report of a single nonzero flag, with exactly mn possible failing support patterns at the first erasure threshold.

## A one-shore inverse theorem

For x in A^l, its pair-sum word has a zero graph: connect i,j exactly when x_i=−x_j. The graph, on values grouped into classes, is a union of cliques (self-inverse values, including zero) and complete bipartite graphs (values paired by opposite sign). Groups with an absent opposite can be treated as one-sided blocks. Any disconnected zero graph yields at least l−1 nonzero sums, just by choosing a component and counting all cross pairs. For equality when l≥5 the component must be a singleton or its complement: a cut with both sides of size at least two has more than l−1 edges. There can then be no further nonzero sum within either side, so the nonzero support is a star.

If the zero graph is connected, it is a full clique (all readings zero), or a complete bipartite graph. The latter gives at least binom(floor(l/2),2)+binom(ceil(l/2),2) nonzero readings. This equals l−1 at l=5 and exceeds l−1 for every l≥6. Therefore the pair-sum distance for l≥5 is l−1, attained by a single nonzero entry, and for l≥6 every extremal support is a star. All the readings on such a star coincide: the other l−1 entries have pair sums zero, so the presence of three forces their values equal and killed by 2.

At l=4 the same proof gives distance 3 for a group killed by 2 (the pair-sum support is a cut or a union of cuts in binary coordinates). More directly in that case the zero graph is a disjoint union of cliques by equality. If 2a≠0, the vector (a,a,−a,−a) instead gives a two-edge support, and it cannot be smaller by the zero-graph argument.

## Tensor support, no tensor-product assumption on the group

Every nonzero row of the rectangle report belongs to the length-n pair-sum code and every column to the length-m code. Therefore the rectangular support has at least d_m nonzero rows and d_n nonzero entries in each, where d_l is the one-shore distance. A single flag attains the product when m,n≥5 or for a group killed by 2. For the one small shore and 2a≠0, put (a,a,−a,−a) in a single column and zero elsewhere; it attains the product 2(n−1). No tensor rank assumption on the input or field assumption is needed.

For equality when m,n≥6 there are exactly d_m nonzero rows. A single nonzero row shows at least d_n nonzero columns; because each nonzero column has at least d_m entries, they must in fact be exactly d_n columns, all supported on the same rows. Both supports are thus stars, the reports are constant along each, and intersecting them determines one common nonzero value. This is the precise output of one flag. In particular at the least failing erasure size there is one pattern per flag, irrespective of the modulus.

A useful dictionary for tournament tilings is that the plate checks separate through the two binary matrix axes, but the unsigned integral read differs from a signed minor. A four-point shore is exactly where the two-against-two matching can beat a singleton star. None of these finite code distances supplies deterministic prime cancellation.
