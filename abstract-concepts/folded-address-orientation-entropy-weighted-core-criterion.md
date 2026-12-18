# A weighted core criterion for folded-address entropy deletion

For an address graph G let W=sum_v w(v), D=max_v deg(v), and F=min over orientations of sum_v w(v) log(1+loaded_degree(v)). By the [orientation entropy deletion theorem](https://github.com/eliottcassidy2000/math/blob/264c47871dcef95481dc569ed913276e89d7e032/research/hardy-littlewood-folded-address-orientation-entropy.md), F=o(log²X) suffices to discard the graph from the actual normalized twin pool. The following exactly characterizes when this **bound** makes the cost negligible.

Let tau_K be the least total weight of vertices one must remove before the surviving graph admits an orientation with every loaded degree at most K. Equivalently the survivor has e(H)<=K|V(H)| in every subgraph H, by the edge-to-slot matching test. Then
  tau_K log(K+2) <= F <= W log(1+K) + tau_K log(1+D).
For the lower bound take an optimal orientation and remove vertices of load >K. Their cost bounds their total weight, and the survivor inherits the load cap. For the upper bound orient the survivor with that cap and charge every other edge to an endpoint in the removed set. No survivor vertex pays for those edges.

Consequently, if W=O(L), log(1+D)=O(L) and L=log X, then F=o(L²) **iff** there are vertex sets of weight o(L) whose deletion leaves graphs of subpower pseudoarboricity (i.e. bounded load cap exp(o(L))). Necessity: if eta=F/L² goes to zero, take K=ceil(exp(L sqrt(eta+1/L))) and remove weight at most eta L/sqrt(eta+1/L). Sufficiency uses the upper bound. No threshold or order needs to be constant across X. A graph can therefore carry polynomial-degree dense cores and still be negligible, provided all such cores can be covered by addresses of small harmonic weight. Merely deleting a small count of addresses is not the right invariant.

There is also a multiscale obstruction. For any one orientation the exact logarithmic cost is
  sum_{K>=0} log((K+2)/(K+1)) * weight(vertices of load >K).
Each superlevel set is an admissible cut for tau_K. Thus the corresponding harmonic sum of tau_K is a lower bound for F. The sets realizing tau_K need not nest; this is a lower bound, not an asserted general optimization algorithm.

These statements characterize the reach of an upper-bound method, not the actual mass of such a core or the Hardy–Littlewood main term.
