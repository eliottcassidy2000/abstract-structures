# Full cap-two wall fibers and the first constant-stack threshold

**Carrier.** Extend the [all-one hidden cube](https://github.com/eliottcassidy2000/abstract-structures/blob/7f47778846a976798b30e2edf4df167e66821221/abstract-concepts/gilbreath-wall-linear-modular-observer-obstruction.md) to fully capped triangles with arbitrary marked walls. Every wall word over 0,1,2 is attainable exactly when no 2 follows its first 1. Once any top prefix contains a 1, its apex cannot be 2, since a live height-two path could not cross the lone newly exposed odd endpoint.

**Inverse.** Recover the top parity by binary Newton inversion. The leading even wall segment fixes the corresponding top entries exactly; the first 1 fixes its own entry; each later even top entry is a free 0/2 choice. The dimension of the resulting cube is the exact new-bit read cost. A whole constant doubling stack reduces by division to a single binary wall: when raising the cap first brings in a third suffix value, the number of compatible suffixes jumps from 2^n to (3^n+1)/2.

**Boundary.** The cap applies to the whole input of this inverse theorem. In a fixed-width driven strip higher entries outside the strip can create contacts later, and the same language is not valid. No count of consecutive-prime configurations is implied.

[Proof, image counts and direct replay](https://github.com/eliottcassidy2000/math/blob/14cde3f65cd176d4515efad9c869fddb61d84dd9/research/gilbreath_cap_two_exact_wall_fibers_and_constant_stack_20261213.md).
