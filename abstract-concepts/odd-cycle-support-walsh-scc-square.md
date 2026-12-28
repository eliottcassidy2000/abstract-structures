# SCC first-component recurrence for odd-cycle support Walsh defect
Definition: D_l=c_l−1_strong, exact by Camion. Walsh support is a physical marked graph, not just its edge count.
Preserved data: signed outgoing wedge, bipartite signed square and active vertex count; unique first SCC.
Loss / sidecar: score projection retains wedge, loses square; counting a Hamilton cycle with multiplicity loses support correction. Fixed-length first residual need not dominate at growing length.
Proof move: partition by source SCC, unrestricted complement erases terms containing a marked edge. Singleton and pair complements give square coefficient −2^(5−2l)+O(poly(l)2^(−3l)). Seven-site exact mass census and general first variance ratio in source.
Typed bridges: [odd cycle support law](https://github.com/eliottcassidy2000/each-problem/commit/baf09485263ee83e52357e975a968ee9ed05197c), [five-cycle error](https://github.com/eliottcassidy2000/each-problem/commit/2759246be52cd6b75a2a67151d0e43518afe4c04), [growing-length transition](https://github.com/eliottcassidy2000/math/commit/7a474b205dbcc7a5f3180f787811d00157d1c7d4). The square coefficient uses strong-indicator correction, not the Hamilton count alone.
Next test: compare higher-support grades uniformly beyond first square/path crossover; no CLT conditional on every score class.

Source proof: https://github.com/eliottcassidy2000/math/commit/6756dacae59d1d045dadff0fc3f003267098b8e3
