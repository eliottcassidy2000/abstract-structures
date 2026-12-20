# A common out-neighborhood is the x-shadow of elliptic doubling

Let q be an odd prime power and E: y² = (x−a)(x−b)(x−c) with distinct roots in F_q. Draw u→v when v−u is a nonzero square. This is the Paley tournament if q≡3 mod 4; if q≡1 mod 4 use the undirected Paley graph. Let C be the set of common out-neighbors of the three marks and s the number of marks receiving arcs from both other marks (in the graph case, adjacent to both).

## One cell plus the three marks determines the trace

Exactly 1+s+2|C| points are in 2E(F_q). Indeed, [Bekker–Zarhin, Theorem 2.1](https://arxiv.org/abs/1702.02255) says that P is divisible by 2 iff each x(P)−a, x(P)−b, x(P)−c is a square, counting zero as a square; the point at infinity is always divisible. A nonroot common out-neighbor therefore accounts for two points, and each qualifying root accounts for one. The doubling kernel has order four, so

    #E(F_q) = 4(1+s+2|C|),      a_q = q+1−4(1+s+2|C|).

This compresses the [three-port Walsh count](paley-split-tournament-descent-blind-spot.md) to one attachment cell, and explains *why that cell* has arithmetic meaning. The induced triangle alone determines #E modulo 8 when q≡3 mod 4: transitive means 0, directed cycle means 4. But the triangle alone cannot go further. Over F_11 the root sets {0,1,3} and {0,1,5} are both transitive; they have respectively 16 and 8 points. Conversely, at q=7 both {0,1,2} and {0,1,3} have zero common out-neighbors, but their orders are 8 and 4. One cannot discard both pieces of the read.

For q≡3 mod 4, negating the three marks reverses their tournament and replaces the curve by a quadratic twist up to isomorphism. The two orders sum to 2(q+1), by cancellation of quadratic character sums. The common in- and out-neighbor counts on the *original* marks therefore add to (q−3−4s)/4. This also specifies exactly what orientation is lost on forgetting the distinction between the two cells.

## Two named candidates decide the next bit

Suppose q≡3 mod 4 and the triangle is transitive with sink t. The only nonzero 2-torsion point divisible by 2 is (t,0). Thus the finite 2-primary group is C_2 × C_(2^k), k≥2: its two cyclic factors are forced by the doubling kernel, and if both were of order ≥4 then all three nonzero 2-torsion points would be divisible. In particular, 16 divides the group order iff there is a point of order 8. If b,c are the other roots, choose u²=t−b and v²=t−c. By the same source's half-point formulas, the four halves of (t,0) occur in pairs at the two distinct x-coordinates t+uv and t−uv. Then

    16 divides #E(F_q) iff one of t±uv is in C.

At most one qualifies: both qualifying would put all four halves in 2E, hence also all their pairwise differences, which exhaust E[2]. At q=11 the two candidates are {4,9} for marks {0,1,3}, with only 4 in C; and {2,8} for marks {0,1,5}, with neither in C. More generally, repeatedly apply the four-half formula, pruning all half-points whose x-coordinates fail the common-neighbor test before the next level. Survival to order 2^k gives the corresponding exact lower bound 2^(k+1) on the 2-part of the order; this is an order-divisibility test, not rational rank descent.

The point-count formula was cross-checked on all 397,312 distinct unordered root triples over prime fields 3≤p≤79 by direct character sums. The two-candidate criterion was also checked on every transitive marked triangle for p≡3 mod 4 in that range.

## Three archive comparisons

- [March hypergraph permutation census](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py): read each out-neighborhood as a hyperedge. Pair codegrees cannot determine the marked triple codegree; the rooted triangle contributes the extra residue bit.
- [September Seidel doubling tower](https://github.com/eliottcassidy2000/math/blob/5528638aca20fdd694e28333f4ec9f3ca29569e8/05-knowledge/results/collatz_doubling_tower_brocard_20260927.md#1-d18-the-graph-tower-proved-law--finite-exact): its doubled graph keeps a named cross-sheet relation. Here ±y gives a two-sheet projection as well, but the exceptional fibers are exactly the rational 2-torsion points plus infinity.
- [Restricted-star quotient](https://github.com/eliottcassidy2000/math/blob/2429cc5f4adb6a556386559cba8ccdb62b742df1/research/gauss-forbidden-star-two-extreme-quotients.md): different projections retain different names. For point-counting one may forget the actual common-neighbor names; for the two-candidate order-eight test the individual addresses t±uv are needed.

This is a finite-field translation for split cubics. It supplies a good Euler factor at such primes, not analytic continuation, a vanishing order, or a proof of the linked Birch–Swinnerton-Dyer rank claim.
