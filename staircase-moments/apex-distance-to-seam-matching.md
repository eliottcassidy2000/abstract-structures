# Distance to a seam needs only one bipartite matching

The [specified-board distance](https://github.com/eliottcassidy2000/math/commit/df66816f98bf8535a0fa6d8d726d26f416b1fdf3) keeps every arc of the target. If only the target degree partition matters, the exact distance has a different matching graph, and no circulation surcharge.

Let H be the high set of the initial even near-regular board and H' the desired high set. Write X=H−H', Y=H'−H, k=|X|=|Y|. Form the bipartite graph on X,Y by taking exactly the initial arcs x→y. If its maximum matching has size ν, then the minimum number of legal apex-triangle moves to any board with high set H' is **2k−ν**.

For the upper bound, directly flip a maximum matching. Its endpoints are disjoint, so all those flips are legal. Pair up the remaining X and Y vertices arbitrarily and exchange each pair by the [at-most-two-move relay](./odd-even-apex-two-flip-transport.md); the relay restores every other degree role. This takes at most ν+2(k−ν) moves.

For the lower bound, consider any reached board with seam H'. Orient the arc-disagreement graph by the initial arcs. Its divergence is +1 on X, −1 on Y and zero elsewhere: at an initially high vertex that ends low the disagreement removes one more outgoing arc than incoming, and vice versa. Decompose its edges into k directed paths from X to Y with all endpoints distinct, plus cycles. One-edge paths are initial legal arcs from X to Y and constitute a matching, hence there are at most ν of them. Every other path takes at least two edges, and every disagreement edge must flip at least once. The lower bound is therefore 2k−ν, independent of cycles or whether any temporary roles were used.

This gives a polynomial-time controller using just the initial marked cross-comparisons. It also characterizes when the shortest seam motion must take a detour: the precise number of extra moves over k is the deficiency of the initial matching. The projected high-set graph itself does not know that deficiency.
