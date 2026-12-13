# Exact thick three-row fibre capacities, including the odd-column defect

Use the atlas's [unique-page factorization and thin capacities](https://github.com/eliottcassidy2000/abstract-structures/blob/b31c54c4eb1ed38f5ed4396cb70eedf3c1d5d1f8/abstract-concepts/unique-page-fibre-factorization-and-thin-capacity.md). Let $F(a,b,c)$ be the maximum edge count of a tripartite graph on classes of sizes $a\le b\le c$, all edges having one or two pages. The local charts contribute independently after fixing the fibre sizes of an old one-page host. For the first thick row count, the following is exact:
$$
F(3,b,c)=
\begin{cases}
6b+2c & \lceil 3b/2\rceil\le c\le 3b,\\
9b+c & 3b\le c\le 6b,\\
15b & 6b\le c .
\end{cases}
$$
The second and third branches generalize to $F(a,b,c)=\min(3ab+c,5ab)$ for $2\le a\le4$ and $c\ge ab$. No claim for the narrow range $b\le c<\lceil3b/2\rceil$.

## Two different upper charges

Let $H$ be the graph between the first two classes, with $p$ edges and $M=ab-p$ missing pairs. Each vertex of the third class has a link: the subgraph of $H$ on its two neighbor sets. Write $v_i,t_i$ for its number of vertices and edges, and $T=\sum_i t_i$. Links have no isolates and maximum degree at most two. We have $T\le2p$, and total graph size is $p+\sum_i v_i$.

**Missing-pair multiplicity.** Fix a missing pair $A_uB_v$. If it occurs inside a link, the endpoint $B_v$ must use some present $A'B_v$ edge in that link. There are at most $a-1$ such edges, each admitting at most two links. So any missing pair occurs in at most $2(a-1)$ links.

**Middle branch.** For a nonempty link with sides of sizes $x,y$, $v_i=x+y\le 2+xy/2$. This is $(x-2)(y-2)\ge0$: when one side is a singleton the other is at most two, and otherwise both are at least two. Thus $v_i\le2+t_i/2+(xy-t_i)/2$. Count the missing pairs by the multiplicity bound. The result is
$$ e\le p+2c+T/2+(a-1)M\le 2ab+2c+(a-3)M. $$

**Wide branch.** In each nonempty link, $v_i\le t_i+k_i$, where $k_i$ is its number of components. Pick a representative edge per component; between one root representative and each other representative there are two absent cross edges in $H$. These $2(k_i-1)$ absent pairs are distinct within the link. The multiplicity bound therefore gives $\sum_i(k_i-1_{k_i>0})\le(a-1)M$. Hence
$$ e\le p+T+c+(a-1)M\le 3ab+c+(a-4)M. $$
Also $v_i\le2t_i$ because there are no isolated vertices, so $e\le 5ab$. These are simultaneous even when the bipartite shore is incomplete.

## Attainment and the necessary missing arm at odd onset

For the wide range, use all $A$–$B$ edges. For each row, make two labelled page requests at each column, and pair requests into $b$ pairs of distinct columns by a cyclic shift. Each pair can be served by either one C vertex on a $1\times2$ star or two C vertices on single cross edges. Independently splitting pairs reaches all $c$ between $ab$ and $2ab$ with $3ab+c$ edges; above that isolate the surplus.

For $a=3$ and even $b$, pair the columns and in each pair use one C vertex for each of the three $2\times2$ rectangles determined by a pair of rows. Every AB edge gets two pages and there are $3b/2$ C vertices. Splitting any rectangle into its two row stars adds one vertex and two edges. This fills the interval from $3b/2$ to $3b$ and gives $6b+2c$ throughout. For odd $b$, apply this to $b-1$ columns and use three two-row stars across the last singleton column, each omitting a different row. The same splitting covers from $(3b+3)/2$ to $3b$.

For the lowest odd value $c=(3b+1)/2$, use the following $3\times3$ seed on three columns, plus the paired construction on the other $b-3$ columns. Omit only the AB edge $(2,0)$. The five C vertices have link sides
$$
(\{0,2\},\{0,1\}),\quad (\{0,2\},\{0,2\}),\quad
(\{1,2\},\{0,1\}),\quad (\{1,2\},\{0,2\}),\quad
(\{0,1\},\{1,2\}).
$$
The first four links are three-edge paths and the fifth is a four-cycle. This uses all eight present AB edges twice, and each C vertex has four neighbors: 28 edges. Pairing the remaining columns proves exactness for every odd $b$. The single missing AB edge is **necessary for an optimum** at this onset. If all AB edges were present, equality in the middle bound would require exactly two pages per AB edge; every link is a rectangle with one or two vertices on each side, and the $1\times1$ rectangle gives strict inequality in the bound. At this $c$, there would therefore be exactly one two-edge rectangle among four-edge rectangles. But row and column page counts are all even, whereas the sole two-edge rectangle puts one page on each of two vertices on one shore. This contradiction exposes the parity mark discarded by the full-shore model.

This establishes a new local score available for the fixed-mass clone problem. It does not force an improving distribution of fibre sizes in unrestricted [Erdős #600](https://www.erdosproblems.com/600).
