# Translated address fold

**Carrier.** A tripartite incidence graph with a unique page per edge, and two tagged copies of each outer vertex. Keep one copy of the middle part.

**Local move.** First pair the outer tags, so each spoke sees only its matching opposite tag. Then open the crossed outer edges, and let each middle vertex read a second address obtained by a fixed group translation. In the cyclic construction the original outer differences occupy a short interval. A mixed pair of an old spoke and a translated spoke gives an outer difference near a half-turn, outside that interval. Thus folding two addresses onto one middle vertex creates no mixed triangle.

**Invariant.** A triangle has a well-defined projected progression and a well-defined middle address (old or translated). These labels do different jobs: the progression guarantees uniqueness within an address, and the separated difference bands forbid cross-address pages.

**Worked test.** Use N=31 and progression steps {1,3}. The tagged host has 155 vertices and 372 edges, all with one page. Opening the crossed tags and the translated spokes gives 744 edges on the same vertices, all with exactly two pages. With N=101 and steps {1,2,4,8}, the exact check is 2,424 to 4,848 edges on 505 vertices.

**Transfer test.** Before folding repeated addresses in another incidence problem, compare their mixed difference supports to the admissible outer support. Distinct addresses are not enough: it is the disjointness of those supports that prevents extra configurations. The graph construction supplies specially prepared hosts, not a theorem about arbitrary extremizers.

[Proof and scope for Erdős #600](https://github.com/eliottcassidy2000/math/blob/19a6b8c1433b5b15a650de86a7be565803e0660b/05-knowledge/results/erdos600_book_cap_matched_outer_lift.md).
