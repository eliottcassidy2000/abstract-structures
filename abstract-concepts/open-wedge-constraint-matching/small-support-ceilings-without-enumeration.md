# Hand proofs for the seven- and eight-parent support ceilings

A graph with no triangle and no K_(2,3) has at most **nine edges on seven vertices** and at most **twelve on eight**. These remove the enumeration at those two sizes from the [exact small-support ledger](https://github.com/eliottcassidy2000/math/commit/28b23cb6d5426edfa5b1ea06eab275eb6fdd9606) and in particular from [the order-43 seven-mate exchange](https://github.com/eliottcassidy2000/each-problem/commit/da5190751a188043e40b9ce1c317dfa8d31f7662).

## The neighborhood bound

At a vertex of degree Δ, its neighbors are independent. Every other vertex has at most two neighbors in that neighborhood (sharing three with the original vertex is K_(2,3)). The remaining z=n−1−Δ vertices span at most floor(z²/4) edges by Mantel. Therefore the whole graph has at most
```
Δ + 2z + floor(z²/4)
```
edges.

At n=8, maximum degree at most three already gives at most twelve edges. For Δ=4,5,6,7 the formula gives at most 12,10,8,7, respectively. The cube attains twelve: its codegrees are zero or two.

At n=7 and Δ≥4 the formula gives at most nine. If ten edges were possible at Δ≤3, their degrees would be 3,3,3,3,3,3,2. Take the degree-two vertex v and its two neighbors a,b. They are nonadjacent and each has two other neighbors among the remaining four vertices. Those four vertices must carry the remaining four edges; a triangle-free four-vertex graph with four edges is a square. Each of a,b attaches to an opposite pair on that square. If it is the same pair for a and b, then a,b have the pair and v as three common neighbors. If the pairs are different, either chosen pair already has the *other* pair as two common neighbors, then gains a or b as a third. Both are forbidden.

Nine on seven is attained by deleting one vertex of the cube. The surviving twelve minus three edges give nine, and the forbidden-subgraph property is hereditary.

These are bounds on the support carrier, not on its free-mate graph or the original graph in Erdős #151.

## Orders 9 through 16

[Hand proof and witnesses](https://github.com/eliottcassidy2000/math/blob/181e191303fadd66df465c9ae6bc76f5ca2fa27b/research/erdos151_small_support_9_10_11_hand_ceilings_20261214.md): the successive support ceilings are 14,17,20,24,27,31,35,40. Four labels make the full two-label sites induce a matching, via complementarity and uniqueness of a pair. Five labels make the full-site graph a Petersen subgraph. The Clebsch chart gives the five largest witnesses by deletion. On nine vertices there are exactly three extremal charts, which can be reserved before a residual mixed-flow test.
