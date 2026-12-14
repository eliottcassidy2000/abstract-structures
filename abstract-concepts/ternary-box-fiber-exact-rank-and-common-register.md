# Ternary box fibers need a common register

The [Pascal graph-rank ledger](pascal-quadratic-pulse-rank.md) and [marked matrix halves](../concepts/marked-binary-matrix-halves/README.md) retain which coordinates interact. For an even-line tensor on ternary addresses, compress each axis to its first two terms. A minimum box then becomes a pure binary tensor. Matrix unfolding rank is only a lower bound for its exact box edit cost.

Over one additional ternary coordinate, the three slices are (U,V,U+V). The exact cost is the minimum over a *single shared tensor* (X) of the sum of the exact costs of (X,U+X,V+X). Separately minimal slice descriptions may not share the same contribution. The four-coordinate control with slice cores 6 and 24 needs four boxes although each two-versus-two flattening has rank three and the slice-cost floor is three.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/c686495c99be20a3050d36133b259cab766c87c0/research/gilbreath_carry_four_coordinate_exact_box_metric_20261214.md): the exact four-coordinate metric gives a permanent floor of 474 box edits from an affine maximum on the actual Gilbreath carry mask at the anchor of 65,536 transitions. This is a distance for the comparison pattern; it is not a height bound or an absolute-shtuka comparison.
