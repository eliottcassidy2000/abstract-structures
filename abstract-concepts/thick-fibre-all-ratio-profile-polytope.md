# A finite profile polytope for all thick fibre ratios; the four-center curve

Start from [the sharp balanced slope and one-center incidence rigidity](https://github.com/eliottcassidy2000/math/commit/12f5eabf5a59ff111c78f79d17d5e79169c74004) and [the wide-shore reciprocal charge](https://github.com/eliottcassidy2000/abstract-structures/blob/1b14544a6a07c9b6ccb5145698ba879cc2f39e95/abstract-concepts/erdos600-thick-three-row-fibre-exact-capacity.md). These are complementary support lines. A finite rational polytope gives the intermediate ones too.

Let $F_K(a,b,c)$ be the maximum edge count in a tripartite graph of these class sizes with one to $K$ pages per edge. Fix the number $a$ of centers and the cap $K$. There is a polynomial-size (in $a$ for fixed $K$), rational, fixed-type linear program for which
$$ LP(a,K;b,c)-O_{a,K}(1)\le F_K(a,b,c)\le LP(a,K;b,c). $$
The error is uniform even at the edge of the aspect-ratio range. This gives the whole piecewise-linear limiting capacity, not only its balanced slope.

**Compact programs.** For each side and type size $s$ allow all integer profiles $(n_1,\ldots,n_{\min(s,K)})$ with $s\le\sum x n_x\le Ks$. The $n_x$ counts contacts using $x$ center pages; a profile variable counts its vertices. Allow nonnegative contact masses $m_{s,t,x}$ exactly when $1\le x\le\min(s,t,K)$ and $s+t-x\le a$. On the B side require $\sum_t m_{s,t,x}$ to equal the profile-weighted number of $x$-contacts from size-$s$ vertices, and analogously on C. Total B and C profiles consume at most $b,c$ vertices; unused vertices are isolates. The objective counts one per BC contact and $s$ spokes per size-$s$ vertex. The program is necessary by counting actual pages. There are at most $O_K(a(aK+1)^K)$ profiles and $O_K(a^2)$ contact masses for fixed $K$.

**Why the fractional data lift.** To assign an individual profile's center pages, put its $s$ centers in cyclic order and allocate each contact a consecutive run of $x$ distinct centers, continuing from the last run. Because the total number of incidences is between $s$ and $Ks$, each center is used between one and $K$ times. Split the slots of each size and overlap among the prescribed opposite sizes with the requisite fractions. For a slot of opposite size $t$, choose a compatible opposite type with exactly that intersection; the displayed feasibility inequality is exactly what permits this. Average such labeled configurations by *one common permutation of the centers*. Thus, for each triple $(s,t,x)$, the marginal stub count is uniform on the ordered compatible pairs of actual types. Since the two shore equations balance the total for this triple, they balance the numbers for **every labeled type pair**. This is the point at which one must keep the intersection mark, rather than merely comparing the two degree sums.

Every rational feasible profile/contact ray, after clearing denominators, can therefore be realized by matching equal labeled stub piles, initially allowing parallel contacts. Replace each large-shore vertex by $D$ copies and use a separate cyclic offset for each parallel contact between a given pair of prototype vertices, with $D$ at least their largest multiplicity. This gives simple BC contacts and does not change the neighbor-center set on any copy. The number of pages on a BC contact is precisely its marked intersection size; the number on a center spoke is its charged local count. The common centers need not be copied. There are finitely many rational generating rays of the feasible cone (including optional isolated vertices). Take fixed physically realizable integral blocks on them. Express an optimum as a nonnegative real combination, round down each coefficient, use disjoint B/C blocks with the same centers, and pad isolates. Rounding loses at most the sum of one block score per ray, a constant depending only on $a,K$. No divisibility across different blocks is assumed.

## Four centers, cap two: all aspect ratios

For $b\le c$, the limiting envelope is
$$F_2(4,b,c)=\min\{\tfrac{24}5(b+c),\ 9b+2c,\ 12b+c,\ 20b\}+O(1).$$
The equality is in the additive asymptotic sense; the displayed minimum is an upper bound without an error term. Breaks are at $c/b=3/2,3,8$. The symmetric first line is the existing balanced theorem, and the last two lines are the wide-shore component/page counts. Here is an exact new certificate for the intermediate line.

Give a C endpoint of type size $t$ price $P_C(1,1)=1/2$ and, for $t\ge2$, price $P_C(t,x)=x(2-t)/t$. Each C vertex together with its spokes costs at most 2, because its total incidence count is at least $t$ and the multiplier is nonpositive when $t\ge2$; at $t=1$ it has at most two contacts. For B, set the costs per overlapping page group (columns indexed by $x=1,2$) to
$$
\begin{array}{c|cc}
s &1&2\\\hline
1&3/2&-\\
2&4/3&2\\
3&1&5/3\\
4&1/2&1
\end{array}
$$
Every allowed contact receives at least 1 from its two endpoints: these B prices cover the cheapest possible C counterpart, namely the largest allowed $t\le\min(4,4+x-s)$. A B vertex pays at most 9 with its spokes since it has at most $2s$ pages and the largest price per page in its row is attained in column 1. Summing proves $e\le9b+2c$. Negative C prices are legal here because **each** center spoke is required to have at least one page. Discarding that lower constraint would invalidate the facet.

For attainment throughout the middle segment use B types of size three and C types of size two, with exactly one common center on each compatible pair. Given a B type and one of its centers, the opposite C type is unique; the converse uniqueness holds too. At $c/b=3/2$ use the same number of replicas per type and degree 2 on each compatible pair. At $c/b=3$ double the C replicas, retaining B degree 2 and C degree 1 on each compatible pair. They attain $(b,c,e)=(b,1.5b,12b)$ and $(b,3b,15b)$; mixing independent large-shore blocks covers the segment to bounded rounding error. The wide construction attains $(b,4b,16b)$ and $(b,8b,20b)$ with four centers; together these lie on the same $12b+c$ face as the ratio-three construction. For ratios beyond eight pad C by isolates. The balanced block and its reflection cover the central ratio range as before.

The next #600 difficulty is not local contact optimization: assigning all old vertices fibre sizes jointly at fixed total order still couples the charts, and the theorem at fixed $a,K$ does not force extensive gain on an unrestricted extremizer.

**Exact two-width residue correction:** [defect-group theorem](https://github.com/eliottcassidy2000/math/blob/34d46557093a21b367e6ea640459a78943332aa6/research/erdos600_two_parameter_defect_group_and_exact_rounding_20261213.md). Two tight ray charts generate a lattice. On each coset the whole integer loss is a finite monotone staircase; deep in the chamber it depends only on a subadditive function on the finite quotient. Its zero-loss subgroup gives the true period lattice. For four centers with cap two the central index is 20; integrality of the LP price alone only sees index five. The middle chamber has no eventual periodic loss.
