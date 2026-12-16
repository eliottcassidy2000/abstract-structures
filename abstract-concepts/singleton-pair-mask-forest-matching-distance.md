# The singleton/pair parity bank is priced by a matching

Let every one of n sites be available as a singleton parity query. Let the available two-site queries be the edges of a bipartite graph G, and assume no other nonzero masks are available. With unrestricted distinct copies of every available mask, the exact count for every *even* target distance d is d(n−ν(G)), where ν(G) is the maximum matching size.

For the lower bound, choose a largest independent vertex set, of size n−ν by the bipartite matching/cover theorem. Every allowed query hits at most one of its singleton input differences. Each difference needs distance d. For the upper bound, use a maximum matching. At each matched pair u,v, take d/2 copies each of u, v and u+v. All three nonzero local differences have distance exactly d; the component uses 3d/2 reads. At unmatched sites take d singleton reads. Independent matched pairs compose by adding distances, proving equality. This proof does not require the availability graph to be a forest, but all the early examples are forests. More generally the same conclusion holds whenever α(G)=n−ν(G).

At odd distance d, the construction gives d(n−ν)+ν by using (d+1)/2 copies of each endpoint and (d−1)/2 of their pair. This is an upper bound in general. If G is a matching, it is exact: the three difference constraints on each pair sum to twice the number of reads devoted to it, so it needs ceil(3d/2). For overlapping pairs the odd lower bound can require additional cuts.

In the [widened 30-wrap frontier](https://github.com/eliottcassidy2000/math/blob/eabf59e75495024e481849408f6536df19902b93/research/collatz-widened-exact-all-apertures-at-distance-8h.md), the first eight phase thresholds are 792,2016,2376,2772,3168,3432,3872,4158 (in units of 1/242). Their only new masks beyond singletons are the following successive pair edges, in zero-based site labels:
- 2016: 4–7
- 2376: 3–9
- 2772: 1–4
- 3168: 4–6 and 8–9
- 3432: 2–5
- 3872: 0–8
- 4158: 1–3

Their matching sizes are 0,1,2,2,2,3,4,4; thus the slopes are 10,9,8,8,8,7,6,6. In particular 2772 and 3168 are already genuine drops in the published frontier, despite the pair graph having the same matching number at all three stages 2376,2772,3168. The apparent discrepancy exposes the scope of the pair-only reduction: inspect the actual masks 18 and 768 as pairs, but the *benchmark lower bounds in the published table* must be applied only when its per-mask checks pass. With these exact labels the independent set lower bound is a direct reproducibility test for each claimed charge.
