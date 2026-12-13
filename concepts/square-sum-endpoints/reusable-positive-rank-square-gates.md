# An unbounded three-contact recursion seeded by Euler's square-sum K4

Use the atlas's [four-label selector](https://github.com/eliottcassidy2000/abstract-structures/commit/2601fe27d862d236b40813fb52052ec03c67fc84), which used Euler's four labels to admit all five strong tilings, together with the [positive-rank insertion gate](https://github.com/eliottcassidy2000/abstract-structures/commit/54bd4dbb82ba25aef0194c618e391760eb821508). This produces arbitrarily many mutually nonadjacent insertions attached to one fixed triple, all in arbitrarily prescribed positive rank intervals. In particular K3 joined to an independent set of any finite size is induced-square-sum realizable under *every* prescribed rank order, despite the obstruction to three-contact insertion at the specific seed (1,2,3).

Take the Euler core (18530,38114,45986,65570), whose six pairwise sums are squares. Choose *any* three labels as a,b,c and let x be the remaining one. On the integral curve E:y²=(x+a)(x+b)(x+c), let P=(x,y) with y the product of the three positive square roots. The table gives the reduced tangent slopes at P.

| x | tangent slope |
|---:|---:|
| 18530 | 865250019/2191385 |
| 38114 | 24689619/56695 |
| 45986 | 1375300131/3075305 |
| 65570 | 1854266019/3898615 |

The denominators are odd and exceed one. To apply the usual short integral Weierstrass form of Nagell–Lutz, set X=9x+3A,Y=27y where A=a+b+c. Then Y²=X³+(81B−27A²)X+54A³−243AB+729C, with B=ab+bc+ca,C=abc. The tangent slope in these coordinates is three times the listed slope, still nonintegral, and its square is nonintegral. Thus the X-coordinate of 2P is nonintegral by the short Weierstrass doubling formula, so 2P is not torsion by Nagell–Lutz. This certifies positive rank for each of the four fixed triple gates without relying on a rank search.

At every insertion on one of these four triples, remove the finitely many points hitting any unwanted old label, using the genus-two guard. Keep the old edge and nonedge pattern and choose the new position in its desired open interval. The curve of each chosen triple never changes: only the forbidden list grows. This allows any finite number of independent new vertices, each requesting any three of the original four neighbors, with any rank order respecting the original four. Relabeling the original three if the fourth is discarded gives the claimed arbitrary rank order for the K3 join. Rational construction first and one common square denominator at the end. This covers new vertices with three contacts, not arbitrary 3-degenerate insertion orders with movable parent triples.

The same recipe has a smaller sparse seed. For a,b,c=1,6,13, which have no square contacts between them, P=(3,24) has slope 61/12. Three times that is 61/4, still nonintegral, so this also proves induced K_(3,n) realizations in arbitrary rank order (up to exchanging which named vertices have the three seed ranks).
