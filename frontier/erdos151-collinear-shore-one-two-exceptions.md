# Exact one- and two-point exterior counts for a large collinear block

Let L be a line of m points; omit all collinear triples. Count labeled two-color selectors.

With one exterior vertex x, color xL arbitrarily. A pair of sites in L with the same color at x must receive the opposite color. A pair with different colors at x is free. Thus the count is Σ_j binom(m,j)2^(j(m−j)). The construction is also an exact pinning test given the cross colors.

With two exterior vertices x,y, let their edge have color c. All triples with two sites of L and one exterior point are allowed. At most one point z in L can make xyz collinear. A site of L has two recorded colors, one to x and one to y. Unless xyz is an omission at that site, both crossings cannot equal c. The two asymmetric patterns (c,¬c) and (¬c,c) each occur at most once, because duplicated asymmetric rows would force contradictory colors on their inside pair.

If no site uses (c,c), all inside edges are forced color c except a possible pair between the two asymmetric sites, which is free. This gives 1+2m+2m(m−1)=1+2m² choices with c fixed. In particular this gives 2(1+2m²) if the exterior pair is itself a disjoint two-point line.

If xyz is collinear and z uses (c,c), an inside edge from z to a site (¬c,¬c) is free, and an edge from z to an asymmetric site is forced ¬c. The old rule still holds among the other m−1 sites. Counting zero, one, or two asymmetric sites gives an additional 2^(m−2)(m²−m+2) with c fixed. Thus in the intersecting-completion case the overall count is
```
2(1+2m²) + 2^(m−1)(m²−m+2).
```
The actual patterns and free pairs give a pinning rule even when neither line has a uniform internal color. Both two-exterior formulas were checked exhaustively for m=1,2,3,4.

Compared with the named rook board for two longer disjoint shores, these are genuine small-shore exceptions: the six-site extra free bit and the Ferrers two-shore distinction both arise from the asymmetric row labels.
