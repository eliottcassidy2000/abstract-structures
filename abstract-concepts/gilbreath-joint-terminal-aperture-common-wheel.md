# A joint last-cell test keeps the same input and the same start

Each absolute-difference diagonal can be read as a succession of folds. Propagating a finite cap forwards gives one allowed interval at each depth. The backward successful set remains a sorted list of integer intervals: the reflected branch is read in reverse order, the translated branch in forward order. Clip to the forward intervals before expanding either branch.

In the [depth-118 joint-aperture replay](https://github.com/eliottcassidy2000/math/blob/eeabb0194f7bf70e5cd191c91171d2c8c3d6c7ee/research/gilbreath-depth118-shared-half-gap-and-common-prime-wheel.md), the same last-gap variable must lie in both projected terminal sets. A separate minimum on each tape cannot decide this. A shared translation needs a second intersection: at each prime the chosen starting residue must avoid the union of both sets of forbidden offsets. Mere individual admissibility is not enough to claim this. Offset CRT admissibility is still only a sieve constraint and does not realize concurrent actual prime tapes.

This is the ordered-interval analogue of the [marked collision-set rule](./marked-collision-sets-and-collatz-reset-square-guards.md): keep the actual witness when intersecting localized observations. A growing prime-wheel proof would also need a genuine consecutive-prime realization step.
