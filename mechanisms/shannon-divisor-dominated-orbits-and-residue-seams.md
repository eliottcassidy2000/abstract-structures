# Divisor domination and the common residue seam

**Object.** A graph with a cyclic Frobenius action, read through the extension degrees at which its associated rational nodal curve has a point.

**Exact mechanism.** Barycentric subdivision turns branch-swapped nodes into ordinary marked vertex orbits. An edge orbit costs at least the lcm of its endpoint periods. In an orbit spanning tree, an optional vertex of length s can be attached to a required vertex of period d dividing s; remove the old first edge to keep a tree. Redirect its other neighbors to d, never raising their lcm weights. Its vertex cost exactly cancels its attachment edge. This is a precise domination rule for optional charts, not a general assertion about every Steiner tree.

**Hidden global datum.** A quotient tree may look connected and still lift to g disconnected congruence classes, where g is the common period divisor. One least-period orbit closes the seam. At equality all cost-neutral operations also cancel as actual cyclic permutation modules, so the first graph homology representation, not just its dimension, is rigid.

**Proof and bridge.** [Exact local formula and equality representation](https://github.com/eliottcassidy2000/math/commit/369ff620201683ee2b2cf8a7d4b836a062ea557e). This can be compared with the [marked Kummer precision bank](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): local ranks alone miss the common residue direction. Neither proves global companion descent or gives an absolute shtuka.
