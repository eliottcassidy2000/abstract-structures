# Paying a crossing geometrically does not pay a strand switch

[Shiva Kintali's Hexagon preprint, §1.3, §2 and §6](https://hexagonmath.org/2612.03660v1) claims plane straight-line drawings with integral vertex coordinates and edge lengths for all finite simple planar graphs. Its mechanism is not to solve five distances at an arbitrary fixed pentagon: it chooses a paid rim, uses elliptic-curve density on a line and inversion on a receiving circle, and keeps an angular margin for two disk extension tasks. Here we use only the *statement* as a conditional geometric input, not an independent verification of the 44-page proof.

K_5 and K_3,3 are the two Kuratowski obstructions. The [archived Petersen surgery](https://github.com/eliottcassidy2000/math/blob/9ac58912691830c0bbe02581568ad4046664f915/05-knowledge/results/petersen_kuratowski_flow_triangles_20261128/README.md) reaches K_5 by contracting a matching and K_3,3 by deleting a vertex then suppressing its three neighbors. The first preserves the integral flow group but changes its energy; the second drops its rank. Here a third operation does the opposite: *planarization adds one independent flow coordinate for every crossing*. The precise observable is transfer between the original strands, not the crossing angle or the Euclidean length.

## Integral polyline transfer, conditional on Kintali

Turn each transverse crossing of a good drawing into a vertex of degree four. Preserve the plane embedding when invoking the preprint (its proof keeps the triangulation's embedding), or use a plane triangulation extending the planarization before applying the statement. Then keep the opposite-dart pairing at each crossing vertex but no longer interpret it as a junction. This gives integral coordinates and integral lengths **for each straight segment** of the resulting polyline drawing, with no extra crossings. It gives integral total arclengths, not necessarily straight original edges: opposite rays need not be collinear. In particular all three named nonplanar graphs remain nonplanar.

## Exact flow sequence and quadratic cost

Let G be connected. Let H be the split graph obtained by putting a separate degree-two vertex on each strand at every crossing, before identifying the two vertices. Label the two strand vertices s_i,t_i. Let Hbar be the planarization identifying each pair. Use unit edge weights on the split segments, independently of their drawn lengths. An integer circulation on Hbar lifts to edge currents on H with divergence m_i at s_i and −m_i at t_i. This gives an exact sequence
```
0 -> Z_1(G) -> Z_1(Hbar) -> Z^c -> 0.
```
The kernel follows by Kirchhoff on each strand. Surjectivity holds integrally: a path in the connected split graph from s_i to t_i gives a lift of the ith unit charge. So the ranks of faithful and planarized flow groups for K_5, K_3,3 and Petersen in minimum-crossing drawings are 6→7, 4→5 and 6→8 respectively; for Petersen's crossing number see [Exoo–Harary–Kabell](https://journals.msp.org/mscand/article/download/1714/1713/1745#page=1). This is a split sequence of groups, not in general an orthogonal product over the integers.

With B_i=e_(s_i)−e_(t_i) and L the unit-resistor split graph Laplacian, the real minimum squared-flow cost at a charge m is m^T R m, where R=B^T L^+ B. Proof: solve Lp=Bm and take the gradient current. It is orthogonal to all feasible divergence-free changes. The real bound is attained by an integral current exactly when the grounded potential vector is integral; since the graph is connected, integral edge differences force all potential entries to agree modulo one. The least integral energy for a *single unit charge* is the graph distance between the two terminals: an integral nonzero current has squared cost at least its absolute current and contains a unit path between the terminals. A shortest path attains the bound.

## Three exact models

Label K_5 by 0,…,4 and split edges 01,23. Label K_3,3 by shores 012 and 345 and split edges 03,14. In Petersen use u_i=i, v_i=5+i, the standard outer step 1, inner step 2, and five spokes. [This straight drawing example](https://algorithm.tamnd.com/crossing-number/) has points [[2,1],[7,2],[3,0],[1,1],[0,7],[3,3],[7,6],[12,2],[1,8],[4,12]]. Exact determinant orientation tests give crossed pairs (57,16) and (38,40), with no other crossings or unrelated vertex-on-edge incidences. This coordinate example is used only to pin the crossing pattern, not for integral Euclidean lengths.

| Carrier | Real energy at the marks | Marks attaining the real bound integrally | Integer cost for a single unit |
|---|---|---|---|
| K_5 | (6/5)m² | m ≡ 0 mod 10 | 3 |
| K_3,3 | (4/3)m² | m ≡ 0 mod 6 | 3 |
| Petersen | (3/2)m₁²+(19/13)m₂² | m₂ ≡ 0 mod 13 and m₁ ≡ 2(m₂/13) mod 4 | 4, 3 |

For direct verification, put the new vertices last, in strand order as above; ground the last. The unit potential numerators for K_5 (denominator 10) are (7,7,5,5,6,12,0), and for K_3,3 (denominator 6) are (5,3,4,5,3,4,8,0). For Petersen the two columns have denominators 4 and 26:
```
 (0,-1,0,0,0,1,-1,1,0,0,3,-3,0,0)
 (12,17,20,24,14,19,21,19,26,18,19,19,38,0).
```
Substitution in Lp=B verifies them. For Petersen the first coordinate forces 13|m₂, the second forces m₁=2(m₂/13) mod 4, and both conditions make every entry integral. Thus the two marks **decouple over the reals but retain a joint parity condition over the integers**. Separate single-coordinate periods would retain only 4Z×26Z and miss the simultaneous class (2,13). This is an actual marked gluing obstruction even in the small Moore graph.

The geometric payoff (integral lengths on segments) and the flow payoff (integer switch charges or integral minimum-energy currents) are different layers. No Pollock or degree-57 result follows from either in isolation. A next check is whether a different minimum Petersen drawing changes the joint congruence even when the same crossing count is retained.
