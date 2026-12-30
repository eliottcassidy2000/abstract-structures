# Single safe-runner mediator and observer radius

[Proof and exact replay](https://github.com/eliottcassidy2000/each-problem/commit/63ce68d76a3e0312c2bbc1943a6e10ff8d1ca722), from S517.

For n≥4, blocker cap unwraps to an interval of width <1/2, hence induces a transitive board. The safe runner with maximum actual phase (minimum tie label) beats a given blocker iff any safe runner beats it. Thus one common mediator suffices for observer 2-king, rather than a matching of many safe runners to blockers.

If the observer is not a source, it has infinite radius iff the first blocker is a global source (including the empty safe set). Otherwise radius 2 if the maximum safe runner beats all blockers, 3 if it beats the first but not all. This is an exact snapshot certificate including ties, not a proof of time-dependent source reachability.
