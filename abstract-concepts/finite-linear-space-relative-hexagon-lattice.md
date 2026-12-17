# Relative hexagon perimeters: all the missing information is an offset and binary cuts

The [absolute hexagon theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/25e95e9fc285537df6e9de9b2103663e0deedcf2/abstract-concepts/finite-linear-space-hexagon-cut-constant-saturation.md) assumes we read actual perimeters. Here each report is only a difference from one reference perimeter. No calibrating division is available, including modulo 2, 3 or 6.

Let G be the incidence graph of a finite noncollinear linear space, with unique lines through point pairs and at least three points on each line. Then over any abelian group the assignments with all hexagon perimeters equal are exactly
```
x(P,L) = a + u(P) + v(L),   u(P),v(L) killed by 2.
```
Here a is arbitrary, and the shared perimeter is 6a. After marking one flag, take a uniquely to be its actual weight, with the residual cut zero on that flag. Thus replacing absolute reads by differences removes one genuine calibration, without introducing any extra torsion phase. The invisible group is A × A[2]^(|V|−2).

## No division by six

Fix the common perimeter b and write w(P,Q) as the sum of the two flags on their common line. The triangle-perimeter comparison from the absolute theorem still works, as b cancels. Namely, for each a,b of the point set the differences w(ai)−w(bi) negate along edges of a connected comparison graph with a triangle. Therefore 2w is one fixed value h on all pairs. On each line, the equations 2x_i+2x_j=h for three or more flags show that all doubled flag weights equal a line constant k_L and 2k_L=h.

Choose any one reference flag e0 and subtract its weight a from every flag. Since 4a=h, the new w is killed by 2. The new perimeter b' is killed by 2 too, since it is a sum of three adjusted pair weights. On a collinear triple of points on L, its w-perimeter is 3k'_L=k'_L, where k'_L is the adjusted doubled flag weight on L. On the other hand, joining that triple to one point off L gives three noncollinear triangles, and their three equations sum to the collinear triangle equation because every spoke cancels. This says k'_L=b' on every line. On the line of the reference flag the doubled adjusted weight is zero, so b'=0. Now the absolute theorem applied to the adjusted assignment gives only binary cuts (its possible constant killed by 3 must itself be zero, because the adjusted flags are all killed by 2). This proves the claim even for coefficient groups in which 2 or 6 is not invertible.

## Exact lattice and a uniform repair

Write W for the inverse image in Z^E of the binary cycle space. The integer span D of all hexagon differences is exactly
```
D = { z in W : sum(z_e) = 0 }.
```
Each generator satisfies the conditions. The total-zero lattice is primitive. Its mod-2 reduction is the even-total hyperplane, and the cycle space lies in that hyperplane because G is bipartite. The right side consequently has index 2^(|V|−2) within the total-zero lattice. The kernel description over Q/Z gives rank |E|−1 and exactly that same torsion index for D, proving equality. In particular the quotient Z^E/D is Z ⊕ (Z/2)^(|V|−2).

Adding one absolute hexagon read restores the index-six calibration: the total-sum image switches from 0 to 6Z and nothing else changes. Alternatively, |V|−1 physical flag reads arranged as a spanning tree recover every weight simultaneously at all precisions, even without an absolute hexagon. Normalize at a tree flag first; each remaining tree flag then reads the difference of the two binary vertex potentials, and connectivity removes the cut. Fewer reads cannot work even as arbitrary integer linear measurements, because the relative kernel over F2 has dimension |V|−1.

For comparison, Petersen needs further *closed shapes* to remove four rational color directions, whereas finite-linear-space hexagons already recover every rational direction except the deliberately uncalibrated offset. These measurement results do not estimate fixed Möbius cancellation.
