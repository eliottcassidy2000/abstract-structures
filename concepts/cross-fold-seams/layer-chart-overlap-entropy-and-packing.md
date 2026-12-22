# Layer chart overlap: protected fibers, entropy and packing

**Operation.** Compare two graphs in a fixed physical labeling by taking the intersection of their allowable edges, not independently comparing spectra. A vertical fiber is a protected common subgraph. The bipartite parity chart can remove every other edge; releasing the fiber constraint leaves only specified fixed-label edges after a constructive two-neighborhood swap descent.

**Exact test:** [restricted #600 proof and replay](https://github.com/eliottcassidy2000/math/blob/ea1ab8acd6e5fb38f7ca6d6241331b2104dd8240/research/kaczynski-erdos600-chart-minimum-entropy-packing-and-poisson-feedback.md). Unique alternating fiberwise minimum is a perfect matching at every positive fugacity. Independent Bernoulli(p) fiber flags give a per-vertex logarithmic overlap exponent −H(p) at critical mass, not an annealed average. A fourth centered spectral moment bounds the low-eigenvalue fraction by O(j^-2); the local mass floor is exp(−O(j)), so its normalized logarithmic contribution tends to zero. Keeping only the exceptional pair rather than all vertical pairs doubles the leading negative log rate on scale jN.

**Cross-links:** archive Sierpinski per-vertex logarithmic hierarchy, Alexander pivot-link interface and prescribed square-sum protected hosts, all pinned inside the proof. Compare [marked path comparison](../marked-path-jet-comparison/README.md) and [across-fold seam](README.md).

**Failure boundary:** a spectral weak limit or local tightness alone does not imply a logarithmic determinant limit; the low mass bound must be carried in the same chart. Likewise minimum and typical charts do not describe the mean overlap. This is a marked graph analogy, not a proof of absolute shtukas, Gilbreath or unrestricted #600.
