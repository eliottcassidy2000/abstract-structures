# Pinned orientations: optimize the floor and ceiling separately

**Pattern.** A pinned/free orientation has local signed-degree parities and global cut capacity. The highest achievable floor L and lowest achievable ceiling U are compatible: one completion attains both. Thus every feasible signed-degree interval contains [L,U], and that one interval is feasible. The parity-rounded cut extrema determine its endpoints.

**Mechanism.** Assign one tail per free edge. The ceiling is an upper assignment quota; a directed transfer path repairs a floor deficit without violating that ceiling. A failed repair exposes a cut of vertices from which no donor is reachable. This is a way to distinguish tests that separate at the level of optimization but must still share a physical assignment. It is not a general claim about unrelated systems of matching constraints.

[Proof and 7,564 exact checks](https://github.com/eliottcassidy2000/math/blob/5fce60facd458c75e1045b3553f0903fd66c1b62/research/gilbreath_pinned_sheet_range_simultaneous_extrema_cut_ratios_20261214.md). Compare [maximum range](lucas-fixed-support-upper-extremes.md) and [the original overload accounting](lucas-flow-cut-budget.md). Applies to the fixed symbolic two-sheet support; no inference about actual prime runs.
