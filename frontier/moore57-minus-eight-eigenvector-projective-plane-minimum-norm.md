# Moore-57: a 114-unit norm threshold and the projective-plane equality case

Assume a degree-57 diameter-two Moore graph G exists. For every nonzero real (−8)-eigenvector r of its adjacency matrix, let m be the smallest nonzero absolute entry. Then

    ||r||_1 ≥ 114m,       ||r||_2² ≥ 114m².

Equality in the second inequality holds exactly for a scalar sign vector on the two parts of an induced incidence graph of a projective plane of order 7. This is a signed real eigenvector theorem, not an existence result.

## Two shells

Choose v with |r_v|=m, change the sign and divide by m so r_v=1 and every nonzero absolute entry is at least 1. Among neighbors of v write P for positive mass, N for negative mass, k for the number of negatives. Then N−P=8 and N≥k. The sets N(w) minus {v}, for w∈N(v), partition the second shell: no overlaps by absence of squares, no members in the first shell by absence of triangles, and every second-shell site occurs. Their signed sums are −8r_w−1. Hence

    ||r||_1 ≥ 1 + (N+P) + Σ_{w∼v}|8r_w+1|
             = 58+9(N+P)−2k
             = 114+16P+2(N−k).

Also each nonzero r_i²≥|r_i|, giving the norm bound. If the norm bound is attained, every nonzero coordinate is ±1. Run the same argument from every nonzero coordinate, reversing sign locally when needed. There are no same-sign edges and each site has exactly eight neighbors of opposite sign. Orthogonality to the constant vector gives 57 sites of each sign. From any one site its eight neighbors supply 8·7=56 distinct same-shore sites at distance two, exhausting the others. Consequently any two points have exactly one common line and vice versa, giving a projective plane of order 7. Conversely such an induced incidence graph gives a (−8)-eigenvector: each external vertex has at most one neighbor on either shore, since pairs in a shore already have a common neighbor in the incidence graph. The total possible external edges per shore is 57·49=2793, and each nonincident point–line pair has exactly one outside common neighbor. There are exactly 2793 such pairs, so every touched external vertex is paired, and the remaining 343 have no support neighbors. At every external vertex the signed sum is zero.

## Application to the named 65-site packing core

For a 65-set T define r=(A−7I)1_T−1 as in the [previous packing test](moore57-global-packing-test-65-site-witness.md). It satisfies (A+8I)r=0 and ||r||²=7800−30e_G(T). It cannot vanish: that would make G[T] 8-regular, girth five, on 65 sites. Counting its first two shells makes it a degree-8 diameter-two Moore graph, whose two nonprincipal eigenvalues (−1±√29)/2 would have equal multiplicity 32 by rationality of the characteristic polynomial. Its putative trace would be 8−32≠0. Thus the integer r is nonzero, and 7800−30e≥114 implies e≤256. A named 65-set can therefore obstruct the 28-tree packing only if the deletion budget is at least 29·65−256+1=1630. This does not exclude a 65-site witness at the full budget of 1653.
