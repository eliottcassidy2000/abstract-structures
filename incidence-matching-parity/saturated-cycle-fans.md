# Peel, then split off saturated cycle fans

A 3-uniform constraint system from the triangles of a bounded-degree graph is more rigid than an abstract incidence hypergraph. In the K₄-free maximum-degree-six case, a four-page edge in a core without private variables leaves exactly one spare neighbor per endpoint. Each spoke then needs that same spare neighbor to survive. Propagate the forced common set: the centers follow a cycle, the four leaves remain fixed, and the degree budget detaches the resulting fan at the incidence level.

**Preserves:** the two-color not-all-equal tests factor across detached incidence components. **Forgets:** components may still share a vertex; edge incidence, not ordinary adjacency, is the correct quotient. **Hostile test:** in a host with an extra neighbor, the forcing can branch instead of yielding a cycle.

[Exact proof and four-page/five-page split](https://github.com/eliottcassidy2000/math/commit/a40f9b7052bc059b50f2267aad62df1bf1ab2946) · [Problem note](https://github.com/eliottcassidy2000/each-problem/blob/main/erdos-151/degree-six-fans-and-order-23.md)
