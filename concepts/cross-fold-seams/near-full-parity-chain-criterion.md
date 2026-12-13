# Chain criterion for optimal near-full mixed-wheel banks

This extends the [two-parity construction and width exceptions](https://github.com/eliottcassidy2000/math/commit/c8671a73602bc831fd0cd85e574eddb90aa964a7) using [the projective seam budget](projective-parity-seam-budget.md). For any parity count r, this is an exact test for one bank, not a classification of which widths admit a bank.

Take n−1 reads with r≥1 modulo 2 and the rest modulo 3, all complements of one site or an adjacent pair. Each read's two endpoints are the start and end cuts of the kept interval. If their joint endpoint graph is disconnected, there is an integer collision: take a nonconstant 0/1 potential constant on its components and cyclically differentiate it; this gives a nonzero ternary signed difference with all kept sums zero. Thus it suffices to consider banks whose joint endpoint graph is a tree.

## Zero-lap part is a binary rank test, not a search

Draw a separate graph on sites with edges for the adjacent pairs omitted by the mod-3 reads and marks for singleton omissions. It has path components, including isolated sites. On an edge, a kernel difference satisfies δ_i+δ_j=T, where T is its total modulo 3, and marks require δ_i=T. Call a component free when unmarked, and let f count those components. Let S be the set of free components of odd length, with length counted in sites.

At T=0 all anchored components vanish. A free path alternates X_j,−X_j; the sum requirement is Σ_{j∈S} X_j=0. A binary activity vector on the free paths is attainable precisely when its intersection with S has size other than one. Indeed two or more nonzero ternary entries can sum to zero by using opposite pairs and, when needed, a triple of equal signs. Each parity window contributes the parity of its number of kept sites on each free path. Put those parities in an r×f binary matrix B. The zero-lap test is that every nonzero vector in ker B meet S exactly once. In particular:

- when S is empty, injectivity at zero lap is exactly full column rank;
- when S is nonempty, ker B may be zero or one-dimensional with its generator meeting S once. Two independent vectors cannot both have this property along with their sum.

For a bank whose endpoint graph is a tree, the arithmetic rows are independent over F3. In prefix coordinates and T, their coefficients on the prefix part are the incidence rows of a forest with the column of cut 0 removed (removing that column does not change the row rank, since each row sums to zero). Hence the mod-3 kernel has dimension r+1. If T is identically zero on it, it is already too large for the above test: in the S-empty case f=r+1, and in the S-nonempty case f=r+2. Therefore a successful bank has nonzero laps. In that case the zero-lap slice has dimension r: f=r with S empty, or f=r+1 with S nonempty. In the latter case B must have rank r and its unique missing binary direction must hit exactly one odd chain.

## Nonzero laps are a short finite-state walk

By negating the ternary difference it suffices to check T=1. Each chain alternates X,1−X. On a marked chain either the marks are inconsistent (no such slice) or they fix X. Each unmarked chain has three choices. For each choice compute its pair (sum of its entries mod 3, vector of parities of its nonzero sites in the r kept masks). Add the pairs across components in F3 × F2^r. The bank fails exactly if (1,0) is reachable; the nonzero total needs no extra guard. A dynamic program on 3·2^r states checks reachability and can retain a parent pointer for a literal pair of colliding routes. After precomputing each site's membership vector, the dynamic program takes O(n·2^r) fixed-word state updates, instead of traversing the 2^n input routes.

This separates two distinct design tasks: eliminate the zero-lap kernel by a rank condition on alternating components; then exclude one residue/syndrome pair. The exact criterion is for near-full circular window banks on the full binary cube. It says nothing by itself about prime occurrence or the Gilbreath edge.

## Padding theorem for any number of parity reads

A successful near-full bank at width n gives a successful bank with the same parity count and the same n'−1 optimum at every width n'≥n+6. Find an adjacency that no omitted pair uses; there is one because there are only n−1 reads. Insert six locked blocks there, each of size one, two or three: (T), (T,0), (0,T,0). Implement each block with one singleton omission at its T and a pair omission joining each zero to that T. Every new site therefore costs exactly one ternary read; original omissions are still physical. The inserted blocks contribute 6T=0 to the total difference mod 3; their contribution to every old parity window is 6·[T≠0]=0 mod 2. Consequently an enlarged collision restricts to an original collision, forcing T=0 and then vanishing on the new sites too. The insertion covers every increase from 6 to 18. Iteration covers all larger increases, with no additional parity read.

This makes a finite seed search useful for each fixed parity count: a single seed pushes the remaining exceptions into a finite interval. It does not imply a seed exists for arbitrary parity counts.
