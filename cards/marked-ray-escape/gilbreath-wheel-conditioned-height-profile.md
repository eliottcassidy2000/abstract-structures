# Wheel-conditioning a half-open fold core

Keep the height-by-input-residue table on [0,S), with S the total driver sum. On a fold at d, transport the old heights by k↦|k−d|, then add exactly one new input at each height 1,…,d with residue S+d−h. This counts wheel-admissible unpaid sites without double-counting zero or storing all addresses. For the actual same-profile prime pair the wheel through 13 distinguishes four admissible unpaid sites from three.

**Failure test:** if the wheel modulus divides every driver, the whole phase table is already determined by the unmarked bands and crossing orientation. Dilation of a two-well alias hides a marked input from every fixed finite wheel; a common distant prefix can hide it from any predetermined finite cuts as well. Adaptive cuts still work. [Proof and tests](https://github.com/eliottcassidy2000/math/blob/f57bf4a7e17e3c41a6c86a1dd52875ea376db70a/research/gilbreath_wheel_phase_mass_and_fixed_cut_blindness_20261214.md).
