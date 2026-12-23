# Sunflowers of minimum Moore boundary words force transversal designs

In a degree-d diameter-two Moore graph with d=2m−1, consider minimum binary A-kernel words of size 2m. Use the [minimum carrier characterization](https://github.com/eliottcassidy2000/math/commit/9c2e9da2db8203882994e9a49751e4f4313d76c2): each such carrier is independent and every off-carrier vertex has either zero or two neighbors on it. Suppose a sunflower of these words has one common m-site core and h−1 disjoint m-site petals. Assume h≥2. Then:

- The h named shores (core plus petals) are jointly independent.
- There are exactly m² transversal cells, each adjacent to one vertex from every shore. They realize a transversal design TD(h,m), or h−2 mutually orthogonal Latin squares of order m after naming two shores as rows and columns.
- There are h·binom(m,2) further distinct cells, each adjacent to a single within-shore pair and to no other label.
- Therefore m²+h·m(m+1)/2≤d²+1. Hypothetical degree 57 (m=29) has at most 5 shores, or **at most four words in the sunflower**. At degree 7 the bound is 3 shores, and at degree 3 it is 2.

Proof. The binary sum of two words sharing the core is the union of the two corresponding petals. This too is a minimum word, so every union of two shores is an independent minimum carrier. Let r_i(v) be the number of neighbors of v in shore i. For any pair i,j, r_i+r_j is either 0 or 2, including when v belongs to the union (then it is 0). Thus all r_i have the same parity. If any is odd they are all 1; if all are even, either all vanish or exactly one is 2. Every cross-shore pair has a unique common neighbor, which is therefore transversal. Count using a named pair of shores to get m² cells, and using arbitrary pairs to get the design property. Within-shore pairs produce distinct pair cells by the same common-neighbor rule. Adding the hm labeled sites gives the bound. For degree 57 and five shores the occupied count is 3016, leaving 234 vertices not adjacent to any shore. The two-word h=3 case agrees with the [three-shore Latin chart](https://github.com/eliottcassidy2000/math/commit/938a49aa4e394a4c5f564b05688bfff3b5638db9).

This bound is for sunflowers with a common core, not for arbitrary collections of pairwise maximally overlapping words. Degree-57 existence and the realizability of four sunflower words remain open.
