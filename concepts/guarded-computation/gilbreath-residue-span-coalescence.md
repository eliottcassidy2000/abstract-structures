# Residue-and-span fibers can coalesce before a guard reads them

**Keep:** ordered residue slots, absolute anchors on each segment, and an independent prime-exclusion test. Lift the least-positive residue gaps by a nondecreasing quotient path. A bounded span fixes the path's total increase, while prime exclusion removes vertices.

**Exact transfer:** a proof that all lifted words agree at one fold depth makes every later contained guard read independent of the lift. If separately erased perturbations have source supports more than the erasure depth apart, no cone at that depth sees both, so the resets can be composed. Do not use this independence when opposite exits share a donor.

**Fixture:** [Actual 248-gap guard strip, proof and replay](https://github.com/eliottcassidy2000/math/blob/0813c0436ca3f657c0c7ef14f89c8bab8dedd7ca/research/gilbreath_248_guard_residue_span_coalescence_20261215.md). Four anchors, the mod-56 residue word and avoidance of multiples of 3 leave 96 words which all agree after 54 folds. Keeping only the residues and anchors permits a five-label shift changing both satellite heights while preserving their contrast. This is a finite fixture, not a general moving-window bound.

**Adjacent:** [rootless wheel colors](../../abstract-concepts/gilbreath-rootless-wheel-colors.md) lack the bounded-span input; [causal source cones](gilbreath-causal-source-cones-and-opposite-staircase.md) explain when nominally adjacent pieces cannot be reset independently.

**Predicate instead of recovery.** [The 282-gap local return](https://github.com/eliottcassidy2000/math/blob/9cf097b58dd6950a391ea19310e0d682e0ab29fd/research/gilbreath_282_guard_two_anchor_arithmetic_fiber_20261215.md) allows the marked gap endpoints to float. Its mod-64 outer-span chart with mod-3/5 exclusions projects 3,648 raw words to two different deep rows, both accepted by the same 30-cell guard. The sidecar bit that selects the row is unnecessary for the guard. Thus the better stopping test can be a constant guard predicate on the reachable set, rather than physical equality of all folded rows. Usually independent height boxes enlarge that reachable set and lose the implication.
