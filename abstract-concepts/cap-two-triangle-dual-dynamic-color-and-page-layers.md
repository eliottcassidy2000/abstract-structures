# Triangle dual, dynamic color, and exact page layers

**Carrier:** an undirected cap-two graph all of whose edges have a supporting triangle. Its triangle dual has maximum degree three.

**Rule:** a color class of independent dual vertices gives a cap-one graph only if no unselected degree-three triangle is assembled from its three neighbors of that single color. A dynamic four-coloring supplies the needed condition; C₅ components only need a proper coloring, as they have no cubic vertices.

**Exact read:** four cap-one spanning layers preserve each edge with multiplicity equal to its number of pages, so their edge total is E₁+2E₂. The pure double-page case has an extraction retaining at least half its edges. This is sharp for extraction within K₄, not an asymptotic extremal ratio.

**Failure witness:** three private-tip triangles attached around an old triangle are independent in the dual but recreate that triangle in their union. Read the original supporting page, not just edge disjointness.

[Proof and #1033 degree ledger](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-erdos600-dynamic-dual-four-cap-one-layers.md).
