# A conservation identity on the disjoint orange forest

Extend [Gauss's actual-parent forest](https://github.com/eliottcassidy2000/math/commit/31f2a248cbace0b6210b8663a732d2e005b5090e). In any finite truncation closed under retained parents, let h(v) be the orange height, c(v)∈{0,1,2} its number of retained children, and t(e) the losing sibling's height for that edge. Then

    Σ_(leaves) h(v) + Σ_(edges) t(e)
      = Σ_(roots) h(v) + Σ_(v with two children) h(v).

For each retained edge v→w one has h(v)=h(w)+t(e). Sum all edges. The outgoing side counts c(v) copies and the incoming side counts one copy except at roots. Subtract the nonleaf copies to get the displayed identity. This includes isolated roots, counted on both sides. It makes the precise obstruction to a root-only height budget explicit: every actual branch duplicates exactly the current height, not merely one unit of mass. Unlike summing full causal triangles, there is no hidden multiplicity for a losing sibling; it is charged once per edge that uses it.

There is a useful probability version with no branch source term. Give a root any mass and pass it through each internal vertex, splitting it arbitrarily among its retained children, with no mass discarded. Denote child-directed masses by m(e) and final leaf masses by m(v). Multiplying the edge equality by m(e) and telescoping yields

    Σ_(leaves) m(v)h(v) + Σ_(edges) m(e)t(e) = root_mass · root_height

for each tree. Thus for a prescribed distribution on terminal observations the unique upstream flow (sum of descendant masses) specifies exactly which sibling tolls its budget pays for. One can use it to compare two disjoint path-cover strategies against the same leaf demand. It is an identity on known marked comparisons, not a technique for assuming budgets on unknown prime gaps.

This is a marked version of the root-plus-branch count for the number of directed paths. It distinguishes the one unit of *count* newly created by a branch from the whole local *height* newly available. Any proposed proof that sums loss across a forest must account for one of these two normalization choices.
