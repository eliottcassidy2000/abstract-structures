# Reserve known supports instead of pruning them out of the certificate

This combines [one-flow exact pruning in the mixed half-slot relaxation](https://github.com/eliottcassidy2000/math/commit/b3c46d369209eeb1703dacf6495cb07cdc5939ac) with the [reserved-support cut](https://github.com/eliottcassidy2000/each-problem/blob/063a095c8b2837b30f196faccd199bc6449c6178/erdos-151/typed-shadow-residual-mixed-flow.md). In the stronger test, **fixing all known exact-two outsiders once dominates every pruning choice**, with no pruning search.

## Statement and scope

Fix a retained neighborhood and its eligible outsider pool, a hypothesized simple-parent split P,N, and an upper contact capacity L_i at each parent. Subtract a slot at every simple parent for its mate. A prospective support allocation consists of:
- a simple/simple graph on P, forbidden on link edges and with no triangle or K_(2,3);
- a distinct mixed-support graph on allowed link nonedges between P and N;
- a nonsimple/nonsimple multigraph on N, with multiplicity at most two and doubled pairs forming a matching of link nonedges.

These are the rules of the contact relaxation, not a claim that every assignment realizes a host. They are the same hereditary support rules used by the reserved-support cut. The demand in the original pool is T=3u−2|P|−ΣL_i, where u is the pool size.

If the known exact-two outsiders form a support multiset K, require K as a lower bound in the allocation. Reject immediately if K violates a structural rule or a capacity. Otherwise subtract its degrees from the capacities and lower the still-needed count by |K|. Enumerate the two same-side layers as **extensions** of their known parts. In every mixed cut use the residual parent capacities and delete every mixed pair already in K from the available flow arcs (its representative has already been counted). In the nonsimple layer, known doubled supports already consume their two endpoints' duplication slots; in the simple layer the known supports initialize the adjacency and codegree tests. This returns the exact maximum in the strengthened relaxation.

## Why it dominates all prunings

Suppose the known-constrained allocation of size at least T exists. For any subset D of known outsiders, delete their support tokens from that allocation, retaining other tokens even if their parents coincide. Each removed outsider lowers u by one and ΣL_i by two, hence lowers the needed support count by one. The same removal from the allocation lowers its size by one and its degrees by exactly the allowed capacity reductions. Structural rules are hereditary. Thus the allocation restricted by deleting D is a valid witness of size at least T−|D| to the relaxation *after that pruning*.

Taking the contrapositive: if any pruned board rejects, the unpruned board with all known tokens fixed also rejects. This holds even if the pruned test deliberately forgets the known tokens left in the pool, because that only relaxes it further. It does not rely on which side of a selected cut owned a deletion. The point is not that fixing reduces the max-flow budget uniformly; it is that it preserves the already witnessed pair incidence and the remaining uniqueness state.

## Strictness

The [half-slot example](https://github.com/eliottcassidy2000/math/commit/b3c46d369209eeb1703dacf6495cb07cdc5939ac) shows why ignoring known nonsimple pairs can miss the entire certificate. The additional obstruction available here is structural: if known exact-two outsiders on allowed nonsimple pairs force two doubled pairs sharing an endpoint, the all-known test rejects immediately independent of total slot count. A contact test which only subtracts degrees does not see that collision. Likewise a known simple triangle already rejects before a mixed-flow computation. Neither observation asserts a counterexample in the original safe-set problem.

This gives a principled combining rule for the two algorithms: use a single residual max-flow for the cheap half-slot model; for the stronger search retain the known pair records throughout, and take each mixed cut only after reserving the actual same-side supports.
