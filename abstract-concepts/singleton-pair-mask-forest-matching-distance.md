# Singleton/pair parity checks on a forest are priced by a linear forest

Every site of an n-site bank can be queried alone. Two-site queries are edges of a forest G. Let L be the maximum number of edges in a subgraph of G of maximum degree two. With unrestricted copies, at *even* distance d the exact length is d(n−L/2).

**Construction.** Use d/2 copies of each of the L chosen edges and give each vertex enough singleton copies to make its incident count d. For a nonempty input support S, the answer distance is d|S|−d·e(S)≥d, since the selected edges form a forest. This costs d(n−L/2).

**Lower bound.** Bipartite capacitated matching (unit edge capacities, capacity two at vertices) gives (L=\min_V(2|V|+e(G-V))), from the usual source–left–right–sink min cut. Among minimizing V take one maximal by inclusion; if the remaining graph had a vertex incident to two or more edges, adding it would weakly improve the expression. Thus G−V is a matching plus isolates. Ignore the singleton differences on V. For each remaining isolate put weight one on its singleton cut. On each remaining matched pair put half weight on the two singleton cuts and their joint cut. Every allowed mask has charge at most one (edges meeting V are charged only at their other endpoint, and no edges connect remaining components). Total charge is n−|V|−e(G−V)/2=n−L/2. This proves the bound for any distance, including odd d before rounding. The even construction uses the exact same edge capacities.

In the [widened 30-wrap frontier](https://github.com/eliottcassidy2000/math/blob/eabf59e75495024e481849408f6536df19902b93/research/collatz-widened-exact-all-apertures-at-distance-8h.md), the first eight thresholds are 792,2016,2376,2772,3168,3432,3872,4158 (in units of 1/242). Their new pair edges, in zero-based site labels:
- 2016: 4–7
- 2376: 3–9
- 2772: 1–4
- 3168: 4–6 and 8–9
- 3432: 2–5
- 3872: 0–8
- 4158: 1–3

The maximum linear forest sizes are 0,1,2,3,4,5,6,7, so the first eight costs at distance 8h are (80,76,72,68,64,60,56,52)h without per-row LP. The ordinary matching number stays put at 2772 and 3168, even though the read budget drops: a site may participate in two distinct half-strength checks. At 4752 the triple mask 584 enters, so the forest proof stops there. This proves the same first eight phases for every even target distance, not just multiples of eight.
