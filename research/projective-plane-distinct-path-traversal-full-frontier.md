# Projective-plane paths: full traversal frontier without rereading a path

This extends the [sharp all-fault length law](https://github.com/eliottcassidy2000/math/blob/33e41d0fd6732db0655d4fc077b3940af67f4a5f/research/projective-plane-open-path-all-fault-length-law.md). Each *unoriented physical path* of length two or three is available once. Different paths with the same endpoints may both be used. This distinction matters after the shorter paths are exhausted.

Let n=q²+q+1, q≥2, and set K=n−1+q²(q+1). For target Hamming distance k≥2:

- For 2≤k≤n, the sharp simultaneous costs are kn probes and (2n+1)k edge traversals, as before.
- For n≤k≤K, the sharp simultaneous costs are kn probes and 3kn−n(n−1) traversals.
- For k>K no such distinct-path bank exists.

The break occurs at k=n, not at the endpoint-pair ceiling. The optimal second branch uses every length-two path, then adds as many physically different paths per longer endpoint pair as are needed.

## Lower bounds and what a path reads

After absolute hexagon measurements, only binary vertex potentials and an independent ternary constant phase remain. A path of length l reads the binary potential sum at its endpoints plus l times the ternary constant. Therefore a nonzero binary-only difference is seen precisely across its endpoint cut. A nonzero ternary difference is seen on every length-two path, regardless of the binary phase, because the two phases have coprime orders.

Every vertex needs k incident probes, so at least kn probes are necessary. The cut between the two shores needs k length-three paths and gives the previous traversal lower bound. There are only n(n−1) length-two paths in all (one per same-shore pair). A bank of N paths consequently costs at least 3N−n(n−1), hence at least 3kn−n(n−1). For a nonincident point–line pair (P,L) there are exactly q+1 length-three paths, one through each Q on L and the line PQ. For an incident pair this would repeat L; there are none. A singleton cut thus caps k at K.

## A bank realizing the saturated-short-path regime

Take the two full shore cliques, by using all length-two paths. Write r=k−(n−1). Add an r-regular bipartite multigraph supported on the nonincident endpoint pairs with parallel multiplicity at most μ=ceil(r/q²). This exists: split the q²-regular nonincidence graph into q² perfect matchings, take full layers of all q² matchings, then add the needed number of matchings from one more layer. Since r≤q²(q+1), we have μ≤q+1, so parallel copies can be assigned distinct physical paths. The endpoint multigraph is k-regular, and it gives exactly kn distinct probes, including n(n−1) short paths.

To prove the multigraph has edge connectivity k, use the smaller side of any endpoint cut, with m≤n vertices, a in one shore and b in the other. The baseline graph is simple apart from the extra cross-shore multiplicities. Hence the cut is at least
```
km − m(m−1) − 2(μ−1)ab
≥ m[k − (m−1) − (μ−1)m/2].
```
As a function of m the last bound is concave. For m=1 the exact bound is k; handle m=2 directly as well. At m=2 the exact bound is 2k−2μ≥k (k≥n and μ≤q+1). For 3≤m≤n−1, the displayed concave bound at m=3 is 3k−6−(9/2)(μ−1)≥k since 2(q²+q+1)≥6+(9/2)q. At m=n−1 the same bound exceeds or equals k because (n−2)r≥(μ−1)(n−1)²/2, using r≥(μ−1)q²+1 and 2q²(n−2)≥(n−1)².

At m=n, oddness gives ab≤(n²−1)/4. The cut is at least nr−(μ−1)(n²−1)/2≥k, since r−1≥(μ−1)q² and 2q²≥n+1. Thus all binary cuts meet the target. Every nonzero ternary phase is detected by all n(n−1) length-two paths, which is at least K. This proves the claimed distance and sharp traversal cost.

At q=2 there are 42 short paths and 84 long paths, with maximum distance 18 and total cost 336. In particular the physical-path ceiling beats the [one-read-per-endpoint-pair ceiling](https://github.com/eliottcassidy2000/abstract-structures/blob/7ab905dab09e4fbab8507d5b5614214a538e7cdb/abstract-concepts/projective-plane-path-read-full-distance-frontier.md) of 10. This is an exact distinction between keeping a seam's endpoints and keeping the actual route. It does not estimate deterministic prime cancellation.
