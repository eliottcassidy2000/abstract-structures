# A two-error gap above the 32-row additive optimum

**Proved.** At 32 rows the additive seam error count cannot be 49 or 50: it is 48 or at least 51. Combined with the [rigid optimal hyperplane cross-cost](https://github.com/eliottcassidy2000/math/blob/94ea61d69056a21195ae0c7bdd45b4941b417a42/research/additive_seam_rigid_hyperplane_cross_cost.md), this gives **at least 208 errors at 64 rows**, versus the 224 pullback upper bound. No Boolean-degree hypothesis is imposed.

## Near-extremal good graphs must be multipartite

Suppose B<=50 at 32 rows. The [32-row quadratic clique proof](https://github.com/eliottcassidy2000/math/blob/e86efc075bf0baf25fd99fe6b3d8b3d8bef7c111/05-knowledge/results/additive-seam-unrestricted-sharp-error-thirty-two-rows.md) excludes a good clique of size 10 at this budget (it would force at least 58 errors). The same proof excludes a size-nine clique at this budget too. Outside it, the crossing count and the clique-nine Turán bound give 65−k errors in total when k outside vertices each have a single bad comparison to the clique. Thus B<=50 requires k>=15. Such vertices split between two singular types in the orthogonal hyperbolic plane, at most nine of each type. At least 48 opposed-type pairs are bad (even with the same-anchor exceptions removed), and there are at least 28 bad crossing edges, a contradiction.

So the good graph is K9-free and has at least 496−50=446 edges. This is within two edges of the balanced 8-partite Turán number 448. [Brouwer’s exact multipartite stability bound, in Kang–Pikhurko, Theorem 1](https://matstud.org.ua/texts/2005/24_1/24_1_012_020.pdf#page=1), forces the graph to be 8-partite: a non-8-partite K9-free graph at order 32 has at most 448−4+1=445 edges.

## A two-edge cross budget actually forces zero

In any such partition, the bad pairs within the eight parts already total at least 48, so at most two bad pairs go between parts. No part can have fewer than three vertices: one part of size at most two forces a total squared imbalance from size four of at least six, and the internal bad count would be at least 51. Pick one representative per part avoiding all endpoints of cross-part bad pairs; each part has more vertices than the at most two implicated vertices it can have. These representatives give a good eight-clique C. Every other vertex has only its own representative as a bad neighbor in C.

Embed the rows as the graph of covectors in the ten-dimensional hyperbolic quadratic space Q(x,l)=l(x). In each part translate its points by its representative. Every difference is singular and orthogonal to the span of the differences of C, by the cited single-bad-neighbor argument. Within a part all such differences also pair to zero, since every pair in the part is bad. Six differences of C from one base point span a nonsingular plus-type six-space (the clique Gauss sum at six is +8); its orthogonal complement is a hyperbolic four-space. Each part thus lies, after translation, in a totally singular space of dimension at most two. It has at most four vertices. The total of 32 forces all eight parts to be full affine planes.

For two parts, a bad cross-pair between their elements occurs exactly when the polar pairing of their two within-plane differences is 1: the representatives are good and the linear cross terms vanish by orthogonality to clique differences. A nonzero bilinear form on two binary two-spaces takes value 1 on at least four pairs (choose the two or more inputs with a nonzero functional, and two partners for each). But the whole graph has at most two bad cross-pairs. Thus all cross-pairs are good and B=48.

## Consequence at 64 rows

If any 32-row affine hyperplane is optimal, the linked cross-cost proof gives B>=224. Otherwise each of the 126 affine hyperplanes has at least 51 errors. Each error is counted in 31 such hyperplanes, so B>=ceil(126·51/31)=208. Double-counting affine six-flats extends a density lower bound of 208/2016 to all higher binary dimensions. Neither this argument nor the two-edge gap proves the 224 optimum for unrestricted 64-row maps.
