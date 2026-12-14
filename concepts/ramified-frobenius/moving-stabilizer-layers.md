# Stabilizer layers have separate divisibility budgets

In an invariant matching by triples, if no setwise packet stabilizer can act nontrivially on its three vertices, then any group element fixing one vertex fixes the other two. In a cyclic group this forces disjoint matching layers, each with a separate count of entire equal-length vertex orbits modulo three.

At p≡2 mod 3 with odd doubling order, a Frobenius three-cycle would have to realize a signed Schur relation proportional to X²+X+1. The missing minus sign forbids it. The quadratic fixed slice can already pack while higher moving layers each force omissions: over the field of size 23^(2·3^e), the lost triple count is at least 3^e−1. At even doubling order, cube-root cosets give perfect invariant packings at all even extension degrees. [Proof and orbit counts](https://github.com/eliottcassidy2000/math/blob/d6f6413c783bc461b0b1ebfb0d5aa467c5b5677a/research/schur_frobenius_moving_orbit_layer_obstruction_20261214.md).

This complements the [fixed-eigenline obstruction](orbit-packing-frobenius-descent.md): an invariant matching can fail even when the fixed vertices alone have a perfect one.
