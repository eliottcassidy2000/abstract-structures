# A common guard for every three-contact chart

The [two-contact compiler](https://github.com/eliottcassidy2000/abstract-structures/commit/6bbdf8febb3ee427b36742aed6d9fb932a7cf5f3) depends on a conic. The [three-contact compiler](https://github.com/eliottcassidy2000/abstract-structures/commit/54bd4dbb82ba25aef0194c618e391760eb821508) instead needs positive rank; arbitrary immutable triples can fail. [Euler's rank certificates](https://github.com/eliottcassidy2000/abstract-structures/commit/06d3ec46e2e4d9af6178b4be25870dfc374b5c57) certify four charts on one core. The reusable rule here is to design the entire hub shore so **all** triple charts have a common non-torsion guard.

Take hub labels a_i=(5i+2)(5i+3). Their pair sums are 2 mod 5, hence nonsquares; a_i+1/4 is a rational square. The point at x=1/4 is non-torsion on each triple's integral elliptic comparison. This lets any other-shore vertex choose arbitrary up-to-three hubs as its exact neighbors, avoiding all other old contacts by the genus-two finiteness test. Preserve any relative order. The guard and residue test play different roles. [All-order proof and K₃,₃ data](https://github.com/eliottcassidy2000/math/blob/d23e767969d55d900217830506c248f59233e5e6/research/square_sum_three_port_guard_and_bipartite_compiler_20261213.md). No general three-degenerate or height theorem is claimed.


**Continuation.** [Guarded forests and one global spine](guarded-forest-and-global-spine.md) give a single induced forest label bank with the common elliptic guard on every original triple, including all connectors in ordered joins.
