# Two seams as exact continuation probes for matrix multiplication

**Marked setting.** Index the n ports by 0,…,n−1, with reflection j* = n−1−j. The ordinary and perpendicular seams read entries (i,i) and (i,i*). A complete two-seam read is exactly the family of diagonal blocks on the reflection orbits U (pairs, and one singleton when n is odd). A legal continuation factor has zero entries in this family: its directed arcs all travel between different blocks. Arithmetic may be over any field; the optimal probe matrices below use only 0 and 1, and the constructions also recover binary inputs with Boolean path semantics. Sharpness for general arithmetic is on arbitrary field-valued inputs subject to the stated support promise.

## Where the tournament tilings enter

Fix the consecutive directed spine on an ordered set of vertices. Each other arc is one free bit. The strict upper triangle of an n-square encodes the free arcs on n+1 vertices by mapping (i,j), i<j, to the chord (i,j+1); the strict lower triangle uses its own transposed copy. With the diagonal included in both halves, use n+2 vertices and encode (i,j), i≤j, as chord (i,j+2), again transposing in the other copy. The paired chord bits at i=j must agree; the shortest chords, those of gap 2, are exactly the shared seam. Conversely every such matching pair of marked tilings encodes a unique square. This is not an assertion about *unmarked* tournament isomorphism classes.

Reversing the order of the column ports sends the anti-diagonal to the diagonal, so the same packing works there; the ordinary and reflected frames must both be retained to compare the two. In the three-layer graph for AB, B connects the intermediate port j to the final column. Reversing just the intermediate matching inserts J, giving AJB, not necessarily AB (I,I already distinguishes them for n>1). Reversing both occurrences of the intermediate indexing is a change of frame and does not change the product. Closing the outer layers along each of the two seams is a different operation: it reads the two sets of returns in AB.

## How many continuation probes reconstruct the original matrix?

A probe fixes B, then reads the two seams of AB. Allow either one legal factor B or a product of two legal factors. Probes are counted as rounds, not as individual scalar reads. With r=floor(n/2) and n≥3, the exact minima for nonadaptive recovery are:

| Given about A | Allowed length of the continuation | n even | n odd ≥5 | n=3 |
|---|---|---:|---:|---:|
| A has both seams zero | one | r−1 | n−1 | 2 |
| A arbitrary | one | impossible | impossible | impossible |
| A arbitrary | one or two | r | n | 4 |

**Single layer.** For an output row i, all observed output columns belong to its orbit U. Therefore no one-step probe can see any entry A[i,j] with j in U. At even n, each row has n−2 unknowns under the zero-seam promise and receives two outputs per probe; at odd n the center row has n−1 unknowns and receives just one. These dimensions give the lower bounds. For even n, number the r pairs cyclically and internally align the two ports: a shift by t pairs, t=1,…,r−1, reads exactly the A entries at the shifted pair for every output row. At odd n, use n−1 selectors: in each output column j separately, list its allowed middle ports outside the orbit of j, using a single 1 per column to scan that list (pad by an empty column). The ordinary diagonal output alone gives the needed off-block entries.

**Two layers.** At even n, add the zero shift to the preceding bank. Its permutation matrix I factors as the forward and reverse one-pair shifts, both legal. Every row now has n unknowns, requiring at least r probes. At odd n≥5, there are at least three blocks. For each desired middle port u, pick ports k and l in two different blocks other than u's. The rank-one selector with every column equal to e_u factors through k and l: the first factor has entries (u,k) and (u,l); for each output column choose exactly one of k,l in a different block from that column for the second factor. Thus the n rank-one probes use only off-seam arcs at each step; they read each original column, by the ordinary seam. The singleton row forces at least n.

For n=3 write the pair {a,b} and singleton {s}. One-step continuations switch blocks and two-step continuations preserve blocks. To recover row s needs two one-step probes for A[s,a],A[s,b]. To recover either paired row's two entries within the pair needs two two-step probes: the pair-to-pair block of each two-step continuation factors through the single port s, hence has rank at most one. Two swap probes E_as+E_sa and E_bs+E_sb and their squares suffice. For a binary or Boolean interpretation the rank-one blocks here are outer products of binary vectors and supply only one bit per paired row.

The lower bounds still hold for adaptive choices over a field: follow the all-zero answer path and count rank on a chosen unknown row (the rank-one argument applies at n=3). For binary-only unknowns and ordinary arithmetic over an infinite field, the constructions still work, but the table does not claim sharpness: a scalar sum can convey more than one bit. For Boolean multiplication (and for binary-only unknowns over F₂), the same nonadaptive lower bounds follow by counting possible answer words on the chosen row; at width three a routed rank-one Boolean block still conveys at most one bit.

## Structural takeaway and reproduction

The two seams together act like blocks, not like an independent copy of every diagonal bit. In the off-seam graph, one-edge probes can never see within a block. Two edges through any other block repair the blind spot. The singleton is the bottleneck at odd width, while its role as the sole intermediary at width three causes a further rank defect. This is a finite composition and observability result, not a tensor-rank bound or a descent theorem. Exact selector coverage was checked for n=3,…,35. The proof gives the full replay: enumerate pair shifts in even order, columnwise lists and two-intermediate routings in odd order, and compare coordinates row by row.

Compare [the marked three-chart multiplication cover](https://github.com/eliottcassidy2000/abstract-structures/commit/3eb1fd1aa6c028347d36a9cf977c0efe34c4438c), which completes a tensor from distinct-index charts. Here the specific output measurements are two geometrically marked closures and one asks what additional layers of graph travel those closures can observe.
