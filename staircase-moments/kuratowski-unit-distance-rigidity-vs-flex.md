# Equal unit-distance budgets, zero versus two geometric degrees of freedom

The [seven-edge extremal masks](https://github.com/eliottcassidy2000/math/commit/f631a1c1d807197d717cc5314ffdf3d0aea282a5) agree in retained edge count. Their actual realization spaces differ sharply. Fix labels, require distinct vertices and keep exactly those seven template edges unit. Work modulo Euclidean isometries, including reflections.

## K5: a rigid hexagon fragment

The retained graph is a hub joined to a path of four leaves. Translate the hub to the origin. Successive leaves are on the unit circle with chord one, so their signed angular increments are ±π/3. If two successive signs differ, the first and third leaves in that two-step segment coincide. Therefore the three signs are identical. Up to isometry there is exactly one realization, with all leaves occupying four consecutive vertices of a regular hexagon. The three discarded distances are forced: √3, √3, 2.

## K3,3: two angular knobs

Label the universal vertex in one part O and put O=0. Label its three opposite neighbors B,C,D so that B is also universal and the two other vertices X,Y of O's part satisfy X∼B,C and Y∼B,D. Rotate to B=(1,0). B and C cannot be antipodal, since then their only common unit neighbor is O and X must be distinct. Otherwise their two common unit neighbors are exactly O and B+C, by reflection across the line BC. Thus X=B+C, and the same argument gives Y=B+D. Conversely any C,D on the unit circle with these six points distinct and the two missing edges nonunit gives a realization.

The missing distances are |B+C−D| and |B+D−C|. Their squares sum to 2+2|C−D|² and differ by 4 B·(C−D). These two reads recover the length and horizontal component of C−D; generically they recover the full labeled framework up to reflection and at most one extra discrete ambiguity. Indeed after reflection fixes the orientation of the nonzero vertical difference (if present), the midpoint of C,D is perpendicular to their difference and has prescribed length √(1−|C−D|²/4), leaving at most two choices. There is a genuine open two-dimensional region of positions: C=(0,1), D=(0,−1) is one valid placement, and distinctness and the two strict nonunit conditions persist nearby. Reflection gives only a finite identification.

Thus the two Kuratowski templates at the same maximizing count differ even before any coloring is attempted: the complete shore forces the hexagon geometry, whereas bipartite registration leaves two continuous degrees of freedom. The discarded comparisons themselves offer natural coordinates to read that flex. This is a statement about finite frameworks, not a chromatic-number bound.