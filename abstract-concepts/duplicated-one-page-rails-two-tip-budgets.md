# Duplicated one-page rails: spend the arms or spend the rail edges

**Intake.** The private-tip prism is the duplicated host of a single triangle. In a bare duplicated one-page base, every vertex index has a rung and a private tip. Mark separately the spare page on each old tip arm and the spare page on each old rail edge.

**First move.** Cyclically orient every base triangle; the old triangles are edge-disjoint. Each nonisolated tip sends to an out-neighbor on one rail and an in-neighbor on the other. Targets at the same tip are distinct, and no base edge is charged in opposing directions on one rail. This gains two per nonisolated tip even when the base has no 2-factor.

**Second move.** Use disjoint tip banks for the two rails. A tip can support any induced matching on its own rail that avoids its old root and all that root's neighbors. Greedy assignment succeeds when N≥4Δ²+4Δ in the base; two new spokes per assigned rail edge give 4m net gain for a base of m edges. Do not combine the two estimates without checking their shared resources.

**Scope.** Outside common neighbors can spoil either move; the bare host has none, and arbitrary extremizers need not contain such a guarded patch.

[Proof](https://github.com/eliottcassidy2000/math/blob/21e43c63ce4c587d683f133bab2a5e94dad56101/research/erdos600-duplicated-rails-tip-grafts-and-induced-matching-banks.md).
