# Three disjoint panel repairs for one deleted triangle

Use [the paid one-panel criterion](https://github.com/eliottcassidy2000/abstract-structures/commit/e0c61727fc52c1fa4442641da14dbe60e7c58b06) for [Erdős #600](https://www.erdosproblems.com/600). Three panels can be rotated around a central triangle and their repairs added **without paying for the deletion three times**.

Let the original graph have exactly one page on each edge. For a triangle with vertices $x_0,x_1,x_2$ (subscripts mod three), let $A_i$ be the outer neighborhood of $x_i$, excluding the central vertices. These three sets are disjoint because any outside vertex adjacent to two corners would give their edge a second page. For each $i$, let $B_i$ consist of vertices in $A_{i+1}$ with exactly two neighbors in $A_i$; let $D_i$ be the largest number of $B_i$ neighbors of any vertex of $A_i$. Take the term to be zero if $B_i$ is empty. Then the gap to the cap-two maximum satisfies
$$
g\ge -3+\sum_{i=0}^2 \left\lceil |B_i|/(2D_i)\right\rceil.
$$
One can also reverse the orientation and take the larger of the two resulting bounds.

**Proof.** Delete the central edges once. In direction $i$ choose the independent spoke set supplied by the one-panel proof: its triangles use only old edges joining $x_i$ to $A_i$ and joining $A_i$ to $A_{i+1}$, and no old edge in these classes is spent twice. The classes for different directions are disjoint. The three inserted stars have disjoint vertex supports $\{x_i\}\cup A_{i+1}$, so a triangle with two inserted edges would have to be within one star, already ruled out by the one-panel conflict test. No retained old edge has lost its page: the deleted edges had only their shared central page. This exhausts the edge budget.

If the six directions of a clean neighborhood have positive nonedge codegree exactly three, all $D_i=2$ when their panels are nonempty, and the bound becomes $-3+\sum_i\lceil(d(x_i)-2)/4\rceil$. In particular a putative $(115,18,1,3)$ strongly regular host gains **at least nine** net edges after this single edit, compared with the one-panel guarantee of one. There is no assumption such a host exists. The clean case permits distant zero codegree; what matters is that the selected panels have only three old witnesses on candidate pairs and no congestion. The unrestricted bounded-gap problem allows higher raw codegrees and may not supply these panels.
