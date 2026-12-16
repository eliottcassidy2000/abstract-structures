# Overlap cancellation shortens an integral unit footprint

[Two quartic masks and the exact frozen-board replay](https://github.com/eliottcassidy2000/math/blob/0a392ea3b28d89f09b5e3ddce5c80f603c2ecdf4/research/fermat-gilbreath-compact-quartic-unit-overlap-and-octic-fifth-flight.md).

- **Carrier:** signed incidence vectors on named slots, with coefficients restricted to −1, 0, 1, and a Newton jet map. The jet does not record occupied positions or cancellations between separately designed masks.
- **Move:** subtract two lower-neutral stencils paying consecutive amounts. Translate the second before subtracting. Opposite signs can cancel at their common sites; any surviving coefficient of magnitude two invalidates the physical move. Check occupancies only on the resulting support, not on the two hypothetical sequential edits.
- **Exact example:** 2431 minus 2430 gives a unit in 42 slots of span with 20 flips, or span 47 with 18 flips. Minimum-count 16-flip units cannot fit within span 63. Count and width optimize different objects.
- **Transfer:** two disjoint opposite copies of the same unit at one dilation preserve the quartic jet but move grade five by separation times the scaled unit. The published (16,320) frozen chart allows this and keeps the exact octic certificate. Neither arithmetic equality nor physical success on that frozen chart gives a consecutive-prime realization.
