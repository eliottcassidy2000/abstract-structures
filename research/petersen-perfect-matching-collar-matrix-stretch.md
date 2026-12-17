# The Petersen two-phase stretch certificate is a perfect-matching identity

The [all-depth minimax result](https://github.com/eliottcassidy2000/math/blob/a6fc5ffa20070a183f808d0415a5d180eeb03f79/research/golden-geodesic-petersen-linear-stretch-all-depths.md) uses two charge lists and checks 2C₁+C₂≤|x| on 63 nonzero even Petersen words. In fact **equality holds on every word**, for a reason that extends to every finite cubic graph with a perfect matching. The matching yields a 4/3 upper bound there, not a 4/3 lower bound for all cubic graphs.

## Two phases from a matching, with no cycle census

Let M be a perfect matching of a finite simple cubic graph G. Orient each cycle of G−M cyclically. At every vertex, let h₁ be its outgoing edge of G−M, and let h₂ be its edge of M. A phase charges precisely when the input even word uses the other two edges and *excludes* hᵢ. Thus, writing Cᵢ for the charge counts and x for the input even word,
```
C₁ = |x| − |x ∖ M| = |x ∩ M|,
C₂ = |x| − 2|x ∩ M|.
```
Indeed an even word has |x| active vertices. At an active vertex a mark is either the excluded third edge (a charge) or a used edge (a subtraction from the active count). The phase-one marks count a used nonmatching edge at exactly one end, and phase two marks each used matching edge at both ends. This proves 2C₁+C₂=|x|. For the published Petersen lists, the second list marks both ends of the matching (0,8),(1,9),(2,4),(3,5),(6,7); the first marks each of the other ten edges at exactly one end. This directly verifies the matching certificate.

Use phase one once and phase two on the surviving full-rank port at each later refinement. On a rank-one port use a shortest linear lift on its one live pattern. The published alternating-port collar construction gives one full-rank descendant per full-rank junction; the marked pattern transports bijectively. If a junction's reachable bridge patterns already have rank one, the same rule is attainable without any new surcharge: on its single possible nonzero input take whichever arc the collar prescription specifies for that phase, then propagate its descendant rank-one patterns at minimum cost. Equivalently for a general graph, define the local map on the whole abstract two-dimensional port space before restricting it to globally reachable inputs; route each formal full-rank port by the same rule. Hence the formula remains
```
W_r(x) = 3^r|x| + 2·3^(r−1) C₁ + (3^(r−1)−1) C₂
       = (4·3^(r−1))|x| − C₂,       r≥1.
```
For Petersen the existing first-round obstruction gives the matching lower bound. Words with C₂=0 attain the ratio 4/3 at every depth. The 4/3 does not get multiplied at each join.

## The collar matrix and the two Moore degrees

After the first collar, in the integer state (W,C₂), every subsequent collar is the same triangular operator
```
[3 2]
[0 1].
```
Its eigen-coordinates are W+C₂ and C₂: the former triples and the latter remains fixed. Two rounds compose to [[9,8],[0,1]], not to a product of two independent local worst-case penalties. In degree two the even local space has only one bit, so a shortest linear collar exists everywhere and there is no persistent rank-two choice: writes triple exactly. Odd cycles are the degree-two Moore graphs at their respective diameters, and Petersen is the degree-three diameter-two Moore graph. The collar argument uses valence and the perfect matching, not the Moore bound or minimality.

## What transfers to the tournament matrix dictionary

The [March binary-square codec](https://github.com/eliottcassidy2000/math/commit/13d150f71366ba520f219679b2c5f34334455e2c) reads a square through its two marked triangular tilings; the [arbitrary product in a fixed tournament Fourier sector](https://github.com/eliottcassidy2000/math/commit/313f190b3d17f60e3245921a39d1e4cb3fde3ac6) preserves the labels of the shared middle coordinate. The matching identity provides a small exact instance of the same discipline: the two phases count exactly the same marked edges but with different endpoint multiplicities. If the collar keeps only total weight, the one-versus-two incidence counts are lost. If it keeps C₂ as well, all later compositions are one fixed matrix power. This is an exact matrix encoding of the update, not a claim about a matrix multiplication exponent or an identification of 4/3 with the earlier 9/4 normalization. The [reflected tournament collar work](https://github.com/eliottcassidy2000/math/commit/ea9e7ef4d665227943b6ca808839e3518db8c7c5) gives the same methodological contrast: preserve the named seam before comparing its totals.
