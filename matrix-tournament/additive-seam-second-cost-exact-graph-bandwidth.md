# Exact bandwidth of a second-cost additive seam mask

At every power of two q≥32,768, the minimum positional bandwidth over all orderings of a seam mask at the second cost is **5q/16−2**. In contrast, an optimum mask has bandwidth q/8−1 in natural block order and at most q/8+15 in the [A203069 order](./a203069-unique-narrow-optimal-seam-all-ranks.md). The second-cost bound is an unlabeled graph theorem: even changing the address order arbitrarily cannot remove the linear separation.

By the [one-row classification](https://github.com/eliottcassidy2000/math/blob/f7dc376776b220795485682da840dddc973c0868/research/heraclitus_additive_seam_second_cost_mask_classification_20261213.md), all second-cost masks have the same shape described in [Hardy's graph dictionary](https://github.com/eliottcassidy2000/math/commit/20c1c01944e0163841bff4a131d53710867a91c0). Put p=q/16 and delete the edited vertex v. There are seven full cliques of size 2p and one short clique of size 2p−1. Each clique has p vertices not adjacent to v, and either p adjacent vertices (full) or p−1 (short). Thus v has degree 8p−1.

## Lower bound

In a width-w layout, every neighbor of v is in its centered window of radius w. The window, excluding v, can contain at most 2w−(8p−1) nonneighbors. A clique wholly inside the window uses p such positions. A clique with a vertex outside the window must lie entirely on that side of v: any vertex on the other side would be more than w away.

Suppose w≤5p−3. The window can contain at most 2p−5 nonneighbors, so at most one clique is wholly inside. At least four of the remaining cliques must go to the same side. Mirror if necessary so it is the left. Translate positions so the left inside window starts at 0 (outside positions are negative). Among these four cliques order their first positions a₁<⋯<a₄. Write o_i for the number of their vertices outside and n_i for the number inside, so n_i is at least their number of neighbors of v. For any i there are at least Σ_(j≥i) o_j outside positions from a_i upward, hence a_i≤−Σ_(j≥i) o_j. All inside vertices of the first i cliques are at positions at most a_i+w, giving
```
w ≥ Σ_(j≤i) n_j + Σ_(j≥i) o_j − 1.
```
Take i=4. The right-hand side is the sum of the neighbor counts of the first three (at least their actual lower bounds), plus the full size of the last, minus one. At most one term loses one to the short-clique exception. It is therefore at least 3p+2p−2=5p−2, a contradiction. This proof allows arbitrary interleaving.

## Matching layout

Use the short clique and three full cliques on the left, three full cliques on the right, and the remaining full clique straddling v. Left to right, place:

1. The nonneighbors from the four left cliques, in short-first group order, then their neighbors in that same order.
2. Any p−1 vertices of the straddling clique, then v, then its other p+1 vertices.
3. The neighbors from the three right cliques in any group order, then their nonneighbors in the same order.

The four left clique spans all equal 5p−2: the short clique is itself one shorter, and every later clique inherits the one-slot displacement in the neighbor bank. The right clique spans are 4p−1, and the straddling clique has span 2p. The farthest possible neighbor of v on the left is at distance 5p−2; on the right the distance is at most 4p+1≤5p−2 for p≥3. This attains the lower bound. The result is a best possible *reordering* bound, not a claim that the A203069 order attains it.

## The third cost is exactly two bandwidth slots wider

At q≥65,536 the [third-cost classification](https://github.com/eliottcassidy2000/math/blob/1af52303d49a6197677ae9818b19c2d9c040ef3e/research/additive_seam_third_cost_one_row_annihilator_20261213.md) says the edit vanishes on the common fiber direction. The edited vertex v stays joined to all 2p−1 other members of its own clique and is joined to four whole external cliques. The other three full cliques are disconnected from this component. Its degree is 10p−1, forcing width at least 5p.

This is attained by putting two of those fully adjacent cliques on each side of v, with its original clique directly around v (p of its other vertices to the left and p−1 to the right). Put the disconnected cliques outside this block. The adjacent full cliques have span 2p−1 and the farthest neighbor of v is at distance 5p. Thus the best reorderings have widths **5q/16−2** at the second cost and **5q/16** at the third. The difference in the number of errors is q/8, but the difference in achievable bandwidth is just two positions.
