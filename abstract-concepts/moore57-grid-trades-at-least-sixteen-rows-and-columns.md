# A degree-57 Moore grid trade needs sixteen rows and sixteen columns

**Conditional obstruction.** Two distinct labelled completions of the same edge-rooted degree-57 Moore grid must change edges incident to at least **16 distinct rows and 16 distinct columns**. If their changed edges are confined to exactly 16 rows, every edge removed from the first grid lies in **at most 26 pentagons entirely inside those rows**. The same condition applies to added edges in the second grid. The row and column conclusions are separate; they do not assume a trade confined to a 16-by-16 intersection exists.

The starting point is the [exact edge-grid identity](https://github.com/eliottcassidy2000/math/blob/2542f88bd086b6bd642179191708468968a30f29/05-knowledge/results/moore_fixed_order_spectra_20261124/EDGE-ROOTED-GRID-AND-NATIVE-WINDOW.md). This is a different inverse problem from the archived [175-pair fixed-exterior bound](https://github.com/eliottcassidy2000/math/blob/cd059ef65092330cc82965f4c91aed28a82bbb5e/05-knowledge/results/fermat_moore57_fixed_exterior_trade_at_least_175_20261212.md): here the edge heads, column and row addresses, and every edge touching the exterior of chosen rows are fixed. It also differs from recovering the cycle type of two deleted rows by their [outside spectrum](https://github.com/eliottcassidy2000/math/blob/84ecec1596886e9581da1d5454320298ef635c70/research/moore57-two-deleted-rows-marked-resolvent-cycle-type.md): the conclusion here rules out two *different* internal completions through a substantially larger band of rows.

## The only adjustable spectral sector

Write M,M′ for the grid adjacencies, D=M′−M, X=2M+I, Y=2M′+I. Both satisfy
`M²+M=56 I+J−R−C`,
where R and C include diagonals. Thus X²=Y² and XD=−DY, YD=−DX. Each grid has one matching between any two rows and likewise between any two columns, so D annihilates the row and column spaces. Hence V=im D lies in the zero-row and zero-column space, on which X²=Y²=225 I. It is invariant under both X and Y, by the two cross identities.

Suppose all changed entries are supported on the square of a set S consisting of r whole rows. Restrict to the induced row slab B=M[S,S], B′=M′[S,S]. Since V has support in S, it is invariant under B and B′, which on V have only eigenvalues 7 and −8. On the orthogonal complement of V in the slab they agree, since D is symmetric. Thus on the whole slab
`B′−B=15(P−P′)`,
where P,P′ are the orthogonal projectors onto the −8 eigenspaces of B,B′. This includes the common parts of those eigenspaces, which cancel. In particular diagonal entries of P,P′ agree.

## A changed edge needs one fifteenth of a local spectral measure

The slab is k-regular, k=r−1, by the inter-row matchings. If uv is an edge of B absent from B′, put f=(e_u−e_v)/sqrt(2). Then
`1 = fᵀ(B′−B)f = 15(fᵀPf−fᵀP′f)`.
Thus the −8 spectral atom of B as seen from f has mass at least 1/15. This test is on an actual changed edge, rather than merely on the spectrum or on a single vertex. Reverse the roles for an added edge.

Let c be the number of pentagons containing uv in B. The spectral moments of f through order four, starting at order zero, are
`1, −1, k, −(2k−1), 2k²−k−c`.
The girth-five condition gives the diagonal moments and rules out a common neighbor of the edge endpoints. A three-walk between adjacent endpoints is a backtrack with 2k−1 choices. A four-walk between them cannot backtrack, since deleting a backtrack would leave a two-walk; nor can it repeat a vertex without creating a triangle or a backtrack. Hence such a walk is precisely a pentagon with the closing edge uv.

The polynomials 1, t+1, t²+t−(k−1) are orthogonal in this spectral measure, with squared norms 1,k−1,(k−1)²−c. Cauchy–Schwarz in this three-dimensional polynomial space gives the reciprocal-mass bound at −8:
`K = 1 + 49/(k−1) + (57−k)²/[(k−1)²−c]`.
That is, the mass is at most 1/K. If the last norm vanishes and its polynomial is nonzero at −8, the mass is zero. The formula uses the actual short-walk moments; it is not an appeal to a global eigenvalue bound.

For k≤7 there is no −8 eigenvalue at all. For 8≤k≤14, K is at least its value at k=14,c=0: 2655/169>15, a contradiction. This proves the 16-row threshold. Transposing the grid gives the column threshold.

## The boundary count at sixteen rows

At k=15, suppose c≥27. Take the quadratic Q normalized to Q(−8)=1 from the preceding orthogonal basis using c=27. Explicitly
`Q(t)=(42t²−43t−503)/2529`.
Its actual squared norm in the spectral measure is at most 338/5049: increasing c decreases that norm because it decreases the fourth moment. Also Q(−1)=−838/5049. The row-contrast space has eigenvalue −1 in the slab, and f projects to it with squared norm 1/56 (its endpoints are in two different rows). Subtracting at least that known spectral contribution gives
`fᵀPf ≤ 338/5049 − (838/5049)²/56 = 94865228/1427574456 < 1/15`.
So even 27 pentagons make the change impossible. This last subtraction uses the row labels, not just girth. Any future finite candidate at r=16 can now be screened edge by edge before testing all outside matches. No existence, optimality of the row threshold, or theorem about unlabelled graph square roots is asserted. The [Hoffman–Singleton and later matching framework](https://arxiv.org/abs/2610.04815) supplies context, not a dependency for the inequality.

## Three archive comparisons

- [Hadamard core descent](https://github.com/eliottcassidy2000/math/blob/1a4a717bf9148129ce4aedd0a9b612343e114045/01-canon/theorems/THM-3403-hadamard-core-maxdet-smith-and-circuit-descent.md): the Gram identity plus a marked low-dimensional direction gives more than the eigenvalue list. Here X²=Y² isolates an adjustable sector, and a known row contrast removes a specific atom inside it.
- [The square-sum zigzag thresholds](https://github.com/eliottcassidy2000/math/blob/cdd1d59640afc802a0ba9ae0ab3351b04564ea4f/01-canon/theorems/THM-4505-small-graphs-encoding-arithmetic-square-sum-zigzag-fences-collatz-alphabet.md): small degree or contact profiles force marked behavior before trying a global path. Here moment constraints on just the endpoints of a changed edge already prohibit the trade.
- [The successor-rook hierarchy](https://github.com/eliottcassidy2000/math/blob/0a0f07af439cc89fc2b3ba55d6cf557c40e2defc/01-canon/theorems/THM-4225-bad-owner-upper-zeta-successor-rook-hierarchy.md): the first two statistics depend on actual common contacts, not anonymous column counts. Here the next marked statistic is the number of simple four-walks returning across the edge, exactly the pentagon count.
