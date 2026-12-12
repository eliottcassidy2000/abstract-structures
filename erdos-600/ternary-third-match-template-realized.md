# Two insertion matchings are sharp for positive-old-page insertions on this cover family

**A cyclic cover construction.** For every cyclic deck order m≥2, there is a connected triangle-preserving regular voltage cover of the 81-point affine-polar base for which the exact maximum number of positive-old-page additions at cap two is **2m=2N/81**. Each added edge here must have at least one old common neighbor, and the graph after adding the edges must obey book cap two. Edges with no old common neighbor are not included in this upper bound.

This realizes the single signed first-moment template isolated in [Hadamard's third-matching reduction](https://github.com/eliottcassidy2000/each-problem/blob/d07a2431c9bdb071e4e2f5bd5928215a8c8bf757/erdos-600/ternary-third-match-one-moment-template.md). In particular that template cannot be eliminated by a physical lift obstruction. The exact ternary escape theorem and the [two-compatible-matchings theorem](https://github.com/eliottcassidy2000/math/blob/df1a815c517c35ccdd9aa35ed52e55f3af16d973/research/erdos600_two_compatible_insertions_for_every_regular_deck_20261212.md) remain valid. What fails is a universal third matching, or any improvement above 2N/81, *within this positive-old-page insertion mechanism*. This is not a counterexample to unrestricted Erdős #600.

## Two marked edges in one old triangle

Use the usual least-significant-first ternary coordinates. The vertices 1,4,7 form one old triangle in the singular direction (0,1,0,0). Give each directed arc 1→4 and 1→7 the generator +1 of Z/m; their reversals receive −1; all other edges have voltage zero. The only old triangle that meets either marked edge contains both, with opposite signs around its boundary. Hence every old triangle has voltage zero.

Any nonadjacent base pair has six length-two routes. At most one route can use a marked edge:
- A length-two route using both marked edges has endpoints 4 and 7, which are adjacent.
- For an endpoint pair containing 1, two routes using different marked edges would require its other endpoint to be a second common neighbor of the old edge 4–7, whose unique common neighbor is 1.
- Without endpoint 1, every route using a marked edge must go through 1, so there is at most one such route.

Thus each nonedge sees either six zero returns or five zeros and a single return +1 or −1. For each marked base edge, choose either endpoint to keep and travel through the other to a neighbor not adjacent to the chosen endpoint. There are 18 choices for the last vertex (20 neighbors, minus the first endpoint and the unique triangle vertex), giving exactly 2·2·18=72 eligible gaps. The contributions are disjoint by the preceding uniqueness. A pair with unequal route returns gives a closed walk whose voltage is a generator, proving connectivity for all m≥2. In the ternary deck these returns produce the recorded signed 72-gap first-moment template, up to the stated marking and sign.

## The six-edge bottleneck at m=3, and the same bottleneck at every m

An absent edge within one lifted fiber has no old common neighbor: a vertex outside the fiber has at most one neighbor in it. An absent edge between fibers over adjacent base vertices likewise has no old common neighbor, because the unique base triangle is preserved and its return along the old length-two route is exactly the old adjacency offset. So every permitted positive-old-page addition projects to one of the 72 base gaps, and must use that gap's singleton return; the other occupied return already has five old pages.

The unique old triangle of such an insertion includes a lift of one of the two marked base edges. There are 2m such old edges, each already lying in one old triangle, so at cap two each can witness at most one added edge. This proves the upper bound for *arbitrary simultaneous selections* of positive-old-page insertions, not just selections of whole fiber matchings.

The two base gaps (0,4) and (2,7) both have their singleton witness through vertex 1. Their cross old edges form a matching: 0–2 and 4–7 are old, whereas 0–7 and 2–4 are absent. Hence the two full singleton-offset fiber matchings do not double-charge an old edge. They attain the bound 2m and add no triangles involving two new edges.

## Why the old-page restriction matters for the full book problem

The [actual book problem](https://conjectures.io/problems/erdos600-erdos-600-parts-i) only requires each edge to end in a triangle; it does not require each newly added edge to have been supported in the old graph. In any of these permutation covers, every outside vertex has at most one neighbor in any given fiber, so we can put *any* graph whose edges have between one and two pages inside each fiber. All new triangles touching an internal edge stay wholly inside that fiber. This can also be combined with the two specified gap matchings, since those go between previously nonadjacent fibers, remain matchings in each base pair, and still leave at most one neighbor per fiber. For example, disjoint K₄s inside each fiber add a further 486 floor(m/4) edges, with two pages on every new internal edge. Thus the 2N/81 sharpness addresses a specific old-page mechanism, not all cap-two extensions even of the constructed graph.
