# Affine simplex products: one lost cut, a parity test for one repair column

The [blind wheel code](https://github.com/eliottcassidy2000/math/blob/85a9b96f3004d32836925d278b0f4e3d7f2cc59e/research/littlewood-prouhet-blind-erasure-bias-antipodal-code.md) has a nine-point product at rank five, and a ten-point repair. The [rank-five all-prime lattice bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1bdbdd5c099fec7ee0a4a78fb631880be0c9c37/sources/robust-integral-rank-five-all-first-sixteen-margins.md) supplies an independent ten-point construction. Here is a direct cut explanation of the product design, and an exact parity rule for adding one unit of margin to any complete simplex product. It concerns local lattice generation, not cross-prime height or Frobenius transport.

Let U and V be integral unimodular affine simplices with m and n vertices. Read the mn product columns (1,u_i,v_j). A margin d means every nonzero prime-field test sees at least d columns, equivalently removing any d−1 columns still generates the integral lattice. Restrict all added columns to the same integral affine chart (first entry one). For 2≤m≤n and n≥3, the original margin is m. The minimum number of extra columns needed to reach margin m+1 is:

- **One** if n is odd.
- **Two** if n is even.

The constructions have the stronger property that after deleting any m columns an actual determinant-one basis remains (absolute determinant one). For K_(2,2) the minimum is instead **three**. These minima are for repairs of the fixed product bank, not minima over all banks of the resulting rank.

## Integral dictionary and min-cut calculation

Put A=[(1,u_i)] and B=[(1,v_j)]. They are unimodular. Send (t,x,y) to
```
(A^(-1)(t,x), −B^(-1)(t,y)).
```
The two block sums are t and −t. Conversely every integral vector of total sum zero arises this way, since the first coordinate of Aα is sum α, and similarly for B. Each product column becomes e_i−f_j. This is an integral isomorphism onto the sum-zero vertex lattice of K_(m,n), not just a binary equivalence. The oriented tree columns form a basis by deleting one vertex row and expanding at a leaf, as in the [incidence-matrix calculation](https://www-users.cse.umn.edu/~reiner/Classes/Schrijver2004.pdf#page=145).

After any fewer than m edge removals this graph is connected. If exactly m removals disconnect it, the missing edges form a minimum cut and isolate exactly one vertex of degree m. Indeed a cut taking a vertices of the m-side and b of the n-side has size a(n−b)+(m−a)b. If both a and b are interior, this is at least m, with equality requiring b=n−b=1, excluded by n≥3. With one side empty or full, equality isolates a vertex of degree m (possibly on either side when m=n). Removing the entire star of one degree-m vertex witnesses the sharp original margin.

For an extra column (1,x,y), the net coordinate at a possibly isolated vertex is its barycentric coordinate up to sign. The two sides each have barycentric sum exactly 1. To repair every minimum cut over every prime with one column, each coordinate on the degree-m vertices must be a unit in Z, hence ±1. The degree-m vertices include the n-side, so their sum can be 1 only when n is odd. If n is odd, assign signs with sum 1 on that side; if m=n do it on both sides, otherwise the other side is unrestricted. If n is even, add two columns: on each side that matters, choose vectors with one zero and all other coordinates ±1 summing to 1, putting the zeros at different vertices on the two columns. Thus every degree-m vertex has an available ±1 net coordinate. In case a minimum cut was removed, a tree basis of the connected complement, together with that extra column, is a full basis by expansion at the isolated vertex. If any extra column was lost, fewer than m original edges were lost and the graph tree still works.

## Two examples and the square exception

- At m=n=3, take U=V={(1,0),(0,1),(1,1)}. The nine product columns have margin 3; the lone additional origin has barycentric coordinates (1,1,−1) on each side, giving margin 4. Every seven survivors have an integral basis, without a prime cutoff or a minor scan.
- At m=3,n=4, one extra affine point cannot attain margin 4. Two work, for instance using barycentric (0,1,1,−1) and (1,0,1,−1) on the four-vertex side.
- At m=n=2, the product is the four points of the affine plane over F₂. With at most two appended affine points, some affine line leaves at most two of the columns outside: the two most frequent points attain this by counting multiplicities (with six points their sum is at least four). Three repairs work: repeat three of the four original columns, so two losses cannot remove more than one distinct original edge, and the remaining square edges contain a tree.

The roles are separate: the graph controls which cuts can be exposed; affine barycentric parity controls whether one integer vector closes every exposed cut. If the appended vector is not required to lie in the first-coordinate-one chart, the odd/even obstruction stated here need not apply. This is a structural link from the Prouhet sampler to lattice gluing rather than an arithmetic claim about prime patterns.
