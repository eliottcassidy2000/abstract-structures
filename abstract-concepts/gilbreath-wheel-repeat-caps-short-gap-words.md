# Repetition thresholds by short old gap words

A finite wheel can repeat marked extremal Gilbreath cones indefinitely exactly at the physical cap of its largest neighboring-unit gap. A smaller cap cuts every period; at the threshold, repeat one CRT-admissible marked window and take all wheel units between copies. For the ten marked templates the wheel through 31 has threshold **58** and exactly **2** maximal gaps per period; the wheel through 37 has threshold **66** and exactly **24**. The first-bridge threshold is a different observable. [Wheel-through-29 and through-31 bridge tables](https://github.com/eliottcassidy2000/math/commit/879eab7ea4fafe8b9659aff66a80e7609e421c22).

Method: a single base-wheel-through-23 scan counts old gap words through length five. Local span bounds make any run of sites deleted by 29,31,37 at most four. An endpoint-survival/interior-deletion inclusion–exclusion weights each old word by its exact CRT lift count, preserving joint deletions. Thus a 3.7-trillion-position wheel is resolved without scanning it. This gives an exact finite-wheel capacity threshold, not an actual-prime attainment or a claim about other kinds of defects.

[Proof, full histogram calculation and replay](https://github.com/eliottcassidy2000/math/commit/61b673de6157ccb3d4afe5e010edfa3478216474).
