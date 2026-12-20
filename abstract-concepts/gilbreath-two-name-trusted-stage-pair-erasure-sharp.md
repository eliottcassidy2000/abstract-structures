# One wrong pair report requires all but one pair when the shallow stage is trusted

Fix n≥4 names and a deletion probability p strictly between 0 and 1. The empty panel and n−1 singleton panels are trusted. Each pair of distinct names may be targeted once (one identical-p two-step count panel per queried pair); no repeated pair reports or deeper queries. We seek the two-name inclusion moments, with adversarial erasures of pair reports.

| Number of pair reports that may be erased | Maximum number of pairs one can leave unqueried | Minimum number of pair reports to take |
|--:|--:|--:|
| 0 | n | binom(n,2)−n |
| 1 | n−1 | binom(n,2)−n+1 |
| 2 | 1 | binom(n,2)−1 |
| 3 | 0 | binom(n,2) |
| ≥4 | impossible | impossible |

Consequently one **arbitrarily wrong** pair report requires exactly binom(n,2)−1 pair panels: correcting one wrong report is equivalent to every two-erasure remainder being injective. At four names this is five pair panels, matching the pair part of [Neményi's four-hole half-hit construction](https://github.com/eliottcassidy2000/math/blob/75442c1308b807f25774e8fe70e1b7cbee83d0f7/research/nemenyi-gilbreath-four-hole-half-hit-targeted-panel-errors.md), but this theorem has a trusted shallow stage, permits all fixed p, and concerns only the two-name layer. It does not claim the same result with unrestricted unequal-hit panels or with repeated pair reports.

## Graph proof

The shallow stage gives all incident two-name totals: recover the omitted singleton total using the fact that the sum of degrees is twice the sum of edge weights. A queried pair directly gives its edge weight after subtracting the shallow totals. Thus an erasure adds an edge to the unread graph, and the remaining unknown weights are determined exactly iff its unsigned incidence matrix is **column-independent**. This means each component is a tree or a unicycle with an odd cycle. Indeed the row kernel alternates across edges, so a connected bipartite component has rank v−1, a connected nonbipartite component has rank v, and the stated graph types are exactly the possibilities at those ranks.

* Without erasures, rank n permits at most n unread edges, and a triangle with all other vertices attached as leaves attains it.
* With one erasure, n unread edges would become n+1, so at most n−1 may initially be unread. A spanning star attains this: adding any one edge to it makes a triangle. More generally the only graphs safe under one new edge consist of stars and at most one isolated triangle. A tree with a length-three path could be closed to an even 4-cycle; a larger unicycle has an internal nonedge whose addition creates two cycles; joining two triangles also creates a component with two cycles. Conversely a single new edge in the stated class causes none of these failures.
* With two erasures, any two initially unread edges can be completed to a 4-cycle by adding at most two edges, whether or not the original edges share a vertex (n≥4). But one unread edge plus any two erasures leaves at most three edges, hence still independent.
* With three erasures, one unread edge is enough to complete a 4-cycle. With no unread edges any three erased edges remain independent. Four erasures can form a 4-cycle even if all pairs were queried.

The 4-cycle obstruction has an explicit ambiguity: put alternating +1 and −1 weights around it. This changes no vertex total and no measured edge once its pair reports are absent. It can be realized as a small signed perturbation of an interior probability law, supported on the four size-two subsets corresponding to its edges. The perturbation has zero total mass and zero first moments, and leaves all moments in layers above two unchanged. Therefore even observing the *other* layers of every surviving count law cannot remove this ambiguity. This is a phenomenon of designed observation panels, not a statement about true prime adjacency.
