# Named wall-triple persistence
[Exact proof](https://github.com/eliottcassidy2000/each-problem/commit/b3ab10ae42db7f1f12530755e0907744703b8e6e), [archived switchboard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1932-tournament-analysis-switchboard.md).
* Carrier: wall times on named edges, starting transitive, each edge reverses exactly once.
* Local register: outer edge time versus interval of two inner edge times; the distance is exact total cyclic lifetime for that triple. Zero everywhere iff every wall step is an adjacent ranking swap.
* Global transfer: total triangle-time is the sum of local lifetimes. Adjacent wall-order edit alters the number of bad triples by at most one. Random orders have bad-triple fraction tending in L² to 2/3; covariance is controlled by shared-edge roles.
* Failure boundary: repeated or simultaneous walls need separate tie/crossing treatment, and a zero duration is not an arbitrary cyclic orientation detector.
