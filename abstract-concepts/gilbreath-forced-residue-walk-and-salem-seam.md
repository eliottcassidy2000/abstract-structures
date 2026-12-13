# Gilbreath forced residue walk and Salem seam

Start at [the residue switch](prime-residue-or-pascal-pulse.md) and [mod-wheel clocks](shortest-wheel-laps-ternary-products-and-pascal-modes.md). Keeping height H−1 at normalized cap H=3k+1 forces a cyclic top walk with first differences 1,H. Mark the wrap and apply the Lucas read. The mod-three residue does additional work: at each zero increment a return is forbidden. Suppressing those forced sites yields an alternating one/two-length cycle with one shorter seam.

The bulk has Fibonacci growth; the seam binds a decaying Perron vector. The large-cycle rate is the degree-four Salem number 1.7220838057…, strictly above φ. The first cycle has 2 cos(π/7) and the second the plastic constant squared. The actual rate counts both high and low Lucas outcomes up to constants at fixed cap. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/9f5547f5802e0e0e9d1e2edb77d5a1a2ce057846/research/ramanujan_gilbreath_mod3_cycle_fibonacci_seam_salem_growth_20261213.md).

Compare [the height-graph pair of pants](https://github.com/eliottcassidy2000/math/commit/367523cd9d07a220d2643b249b357ba349dbabd3): there the top height cap changes the graph. Here the raw prime residue changes the legal *traversals* before suppression. Further wheel constraints are not independent, and no actual prime-gap frequency is asserted.
