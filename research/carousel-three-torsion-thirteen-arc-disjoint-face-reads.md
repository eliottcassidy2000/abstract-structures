# Thirteen arc-disjoint reads of the carousel's order-three return

Use the nine-carousel and an apex 9 beating precisely 0,3,6, with all cyclic faces filled. By the [carousel loop calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/76c311e2a3ea062ea21c2fd4866641fde66dd818/research/carousel-cyclic-face-loop-group-and-sharp-three-torsion.md) its loop group is C₃. This answers the [physical redundancy question](https://app.slack.com/archives/C0CR5PHT4LR/p1797539657786859) for the [named transitive-face read](https://github.com/eliottcassidy2000/math/blob/c218a5cefff83f0e483738b5d7c20084226123df/research/carousel-order-three-single-face-ternary-precision.md).

In fact **every transitive triple reads the same generator** if oriented from its source along the two-edge route to its sink, and then backwards against the direct arc. Assign a mod-3 charge of −1 to every old directed arc, charge 1 to apex→O, and charge 0 to I→apex. Every filled triangle has total charge zero (−3 or 1−1+0). The old transitive triple 012 has charge −1, so this cochain is the primitive identification with C₃. For a transitive triple with the apex as source, sink or middle, the signed charge is respectively 1−1−1, −1+0−0, or 0+1−(−1). All are −1 modulo 3. Consequently the same named group element, not just the same nonzero order, is read without independent calibration of individual faces.

Here are **13 arc-disjoint primitive comparisons**, represented by their unordered triples:

    014, 167, 347, 023, 278, 057, 068, 125, 369, 138, 249, 456, 589

The remaining edges are 09, 19, 26, 35, 48, 79. The upper bound is elementary: removing edges of any collection of arc-disjoint triangles subtracts an even degree at every vertex of K₁₀. The uncovered graph therefore has odd degree at all ten vertices and at least five edges, making 14 triangles impossible (they would leave three edges). Thus 13 is sharp, even before requiring each triangle to be transitive.

In particular any three of these comparisons give one-wrong-report correction by majority on a shared target register. All thirteen tolerate six faulty reports, or up to six individual arc faults provided a fault can affect only comparisons reading that arc. A change of global frame or common calibration is not an independent physical arc fault. This calculation describes the ternary mark, not a nonzero additive real pressure on the torsion loop.
