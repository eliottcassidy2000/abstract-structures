# Moore positive-equality shores leave a permutation design

Assume a diameter-two Moore graph of degree d=s²+s+1 contains two induced degree-s Moore graphs P and L, with no edges between them. This is precisely the equality geometry for the [positive real eigenvector bound](moore-eigenvector-dual-minimum-norm-recursion.md). Write n=s²+1. The following are additional necessary conditions, not a construction.

1. The vertices touching the two shores are uniquely the n² cells (p,l) of P×L, one for each pair p,l. Each cell is adjacent to those two shore sites.
2. Each untouched vertex corresponds to a permutation matching of the n×n grid. Distinct untouched vertices' matchings have at most one common cell. Every cell belongs to exactly 2s−1 of these matchings.
3. The graph H induced by the n(2s−1) untouched vertices is s-regular. Each of its connected components has size divisible by n, say nk, and includes exactly k permutations through every cell. In particular a component of size n consists of a Latin-square decomposition of the grid, and is itself a degree-s Moore graph. On the degree-57 branch H has order 650 and degrees 7, so all component sizes are multiples of 50; any 50-component is an additional Hoffman–Singleton shore.

## Proof

The shore pair has a unique common neighbor, and no external vertex can meet a shore twice by triangle- and square-freeness and the diameter-two property inside each shore. This gives the grid. An untouched vertex u is at distance two from every shore site, so its touched neighbors select each row and each column exactly once. Thus u has n touched neighbors and d−n=s untouched neighbors. Two such permutations share at most one cell by square-freeness.

For a cell (p,l), any other row p' which is not p or adjacent to p within P must be reached at distance two through a unique cell in row p'. Rows adjacent to p cannot be used, since the corresponding length-two path already passes through p. Row p itself is forbidden by triangles. Hence the cell has n−1−s touched neighbors, and d−2−(n−1−s)=2s−1 untouched neighbors. Their permutations all pass through the cell.

Let B be the 0–1 incidence matrix from untouched vertices to cells, and H also denote the adjacency matrix on the untouched vertices. Since adjacent vertices have no common neighbors and all other distinct vertices have exactly one, which is either untouched or a cell, the identity is

    BBᵀ=(d−1)I−H−H²+J.

For each connected component K, its indicator lies in the s-eigenspace of H, and (d−1)−s−s²=0. Center it by subtracting |K|/[n(2s−1)] times the all-one vector. The centered vector is killed by BBᵀ, so also by Bᵀ. Since each column of B sums to 2s−1, every column has exactly |K|/n ones in K. Thus |K|/n is integral. At |K|=n all the permutations in K partition the grid, and the s-regular girth-five component saturates the first two shells, making it a smaller Moore graph.

A further necessary condition for two size-n components: their Latin-square decompositions are orthogonal. Every two opposite-component vertices have exactly one common cell because they are nonadjacent and cannot share an untouched neighbor across components. Label the cells by their two permutation-class labels; every ordered label pair occurs exactly once.
