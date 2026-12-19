# Erdős 600/1033: exact addition-only completion of the balanced triangular prism

The [six-part frontier](erdos-prism-density-book-frontier.md) explains why the triangle-free vertical edges of the prism scaffold matter. Keep every original edge and ask the price of making every edge lie on a triangle. This modifies the classical scaffold of [Conlon–Fox–Sudakov](https://www.its.caltech.edu/~dconlon/books-vs-triangles.pdf), not the separate [butterfly construction](https://woutercvb.github.io/Erdos1033_smalloptimization.pdf) for the unrestricted #1033 constant.

Let U_1,U_2,U_3 and V_1,V_2,V_3 all have size k≥1. On each shore place the complete tripartite graph; between shores place just the complete pairs U_i,V_i. Before edits the degree is 3k at every vertex, m=9k², and precisely the vertical edges have no triangle. For a given book cap B (maximum triangles per edge) the exact minimum number of edges to add is

- impossible for B<2k;
- 2k for 2k≤B<3k;
- ceil(3k/2) for B≥3k.

Moreover the least possible maximum triangle degree sum, over all addition-only completions, is exactly 9k+3. Both optima (minimum cap and minimum maximum degree sum) hold together with just 2k additions. The completed graph has n=6k and m=n²/4+n/3 at that optimum. Neither fixed-cap asymptotic in #600 nor the unrestricted estimation question in #1033 follows.

## Marked endpoints and the sharp book tariff

Mark vertices incident to some added edge. For each i, the marks must cover K_{k,k} on U_i,V_i: a triangle containing an original vertical edge needs a new edge at one of its endpoints. Conversely, any new edge at an endpoint supplies a common neighbor with *every* vertex in the corresponding opposing part. E.g. a new edge from u∈U_i to another vertex of U_i uses its old vertical adjacency; a new edge from u to V_j for j≠i uses the old tripartite edge from V_j to V_i. Thus the exact condition is that for each i one of its whole parts be marked.

There are only two types of added edge. An off-diagonal cross edge U_i,V_j sees k+k original common neighbors (U_j and V_i). A same-part edge sees 3k (the two other parts on its shore and its opposing part). Any repair adds at least one edge. Below cap 3k only cross additions are possible. On at least one shore two full parts must be marked, so at least 2k new edges are necessary. Match U_1 to V_3 and U_2 to V_1, both perfectly; this covers all three vertical boards. The added edges form a matching, so their original 2k pages cannot grow. Every old edge gains at most two pages, so its final book is ≤k+2≤2k for k≥2; for k=1 the six-vertex graph directly has book 2.

Above or at cap 3k, the 3k required marked vertices force ceil(3k/2) additions. Match U_1 to V_3; within U_2 match vertices in pairs. If k is odd, connect the one unused U_2 vertex to any V_3 vertex. Internal new edges still have exactly 3k pages: no two vertices in a matched U_2 pair gained any outside adjacency. A new cross edge gains at most one additional page, since only one endpoint can have another added neighbor. An old edge gains at most four pages, so is at most k+4≤3k for k≥2. At k=1 the previous two-match construction already works.

## Exact #1033 cost for the completion

Write added degree as D(v). If any vertex has D(v)≥2, take one of its new edges and one old common neighbor: that triangle has total added degree at least 3. Otherwise the additions form a matching. If an entire shore is marked, an old triangle there suffices. Otherwise, relabel so U_1 and U_2 are both fully marked. If any added edge is internal to a U part, it forms a triangle with a marked vertex in another U part. If there is none, the 2k vertices in U_1,U_2 are matched across to at least 2k different marked V vertices. At least one is in V_i for i=1 or 2. Take a new edge incident to any vertex of U_i; that edge has every member of V_i as an old common neighbor, so it gives a triangle on three marked vertices. This proves 9k+3 in all cases. The two perfect cross matchings above attain it because added degrees are at most one.

## Replay and archive lenses

Enumerated 31,995 candidate completions: all added-edge subsets at k=1 and all of size≤4 at k=2; obtained minima at caps 2k and 3k. Directly scored the two-perfect-matching construction at k=1,...,32 and the high-cap construction at k=2,...,32. No asymptotic extrapolation from the finite runs is used in the proof.

- [Time-Burnside stabilizer](https://github.com/eliottcassidy2000/math/blob/718deb901f7cd97f9cdf793e7347ebffd4023c97/07-reflections/lrc-time-burnside-fourier-quotient-s571.md): preserving the full phase word, not only density, restricts the admissible symmetries; preserving the exact covered edge set here restricts admissible edits.
- [Sparse owner-pivot dipoles](https://github.com/eliottcassidy2000/math/blob/acf7923aaadc653ac504215acc51585ff6d027aa/01-canon/theorems/THM-3666-lrc-owner-pivot-dual-pair-swap-twist-basis.md): a local two-site change preserves an aggregate while changing an exact marked constraint. Here one off-diagonal edge repairs two marked boards, but exact page counts cap that action.
- [Chan–Pak literal bridges](https://github.com/eliottcassidy2000/math/blob/73c7343e205a7a7cebf8b3f18c322fc774d4a6e9/05-knowledge/results/chanpak_gap_cubical_geometry_20261122/LITERAL-BRIDGES.md): keep the actual reversed pair instead of comparing two unmarked spectra. Here a new edge's two endpoints replace the missing global support information on the vertical boards.
