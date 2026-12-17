# Zero-sum color banks: exact universal test set and residual group

This generalizes [Hardy's twenty Petersen tests](https://github.com/eliottcassidy2000/math/blob/46cca2ef694092faa38f651e3b3506474a6b0ba8/research/hardy-petersen-closed-circuit-twenty-test-criterion.md) to any number m of colors. This is the abstract zero-sum color model, not an assertion that a physical graph realizes every circuit type for each m. A word consists of marks x_i in an abelian group with sum zero. Receipts are singletons x_i and pair sums x_i+x_j. A test support records exactly which of these receipts are nonzero; a bank may repeat receipts.

## Exact universal distance tests

The inclusion-minimal nonzero report supports, as the coefficient group varies, are precisely:

1. A binary word constant nonzero on a nonempty even set B and zero off B. It detects the singletons in B and the cut from B to its complement.
2. An odd set B split into two nonempty unordered parts U,V with odd size difference |U|−|V| in absolute value at least 3. Give its two parts opposite nonzero marks of order any prime dividing that difference, leaving zero outside B. It detects the singletons in B and every pair meeting B except the pairs between U and V.

Thus the universal distance of a bank is the least weighted hit count over these support tests. The first genuine odd obstruction requires five colors (four against one, giving order three). In general a new odd prime p first appears at m=p+2. The list takes a minimum across coefficient groups. Over a fixed group use the residual presentation below; simply dropping unavailable tests need not suffice.

To prove the list, start with any nonzero word. Its nonzero colors split into negation orbits, independently of the zero colors. Within an orbit the zero-pair graph is either a clique on an order-two mark, complete bipartite on opposite distinct marks, or has no edges if only one sign appears (then take its separate isolated vertices as components). If a zero-pair connected component has even size, put an order-two value on it. If there are at least two odd components, put such a value on their union. The binary receipt support in either case is contained in the old support. The only remaining case is a single odd connected component. A singleton or an odd clique of order-two marks cannot have sum zero, so it is bipartite with both shores nonempty. The sum-zero equation says that the size imbalance annihilates its nonzero value. The imbalance is odd and cannot be ±1; taking a prime divisor preserves exactly the receipt support. This proves domination.

For minimality, requiring all the original zero singletons forces the complement of B to be zero. Requiring all the original zero pairs within B forces the marks to be determined up to a common signed value, because their zero graph on B is connected (a clique or a complete bipartite graph). In the clique of size two they are opposite and its two-color sum is already zero. In a larger clique the common value is killed by two. In the odd bipartite case the size imbalance kills the value; since this number is odd, a nonzero choice cannot have order two. In every case a nonzero remaining word has exactly the same receipt support. Distinct listed supports are therefore necessary for a support-based universal test suite.

The exact count is
`2^(m−1)−1 + sum_(odd r=5..m) binom(m,r)[2^(r−1)−1−binom(r,(r−1)/2)]`.
It is 7,20,61,196 for m=4,5,6,7. The two nonempty shores account for the subtraction of one; exactly the nearly balanced unordered partitions have difference one and do not contribute.

## Full residual group after erasure

Now keep any subset of singleton and pair reports and ask for the differences invisible on that subset. Draw a graph on the colors with one edge per retained pair, and mark vertices with retained singletons. Every component touching a marked vertex is zero. Among the other components, let b be the number of bipartite ones, including isolated vertices, and o the number of nonbipartite ones. For the former write d_i for the signed shore-size difference; for the latter write epsilon_j for the component size mod two. Invisible words over A are exactly the homomorphisms into A from
`G = [ Z^b ⊕ (Z/2)^o ] / <(d,epsilon)>`.
Indeed edges propagate a sign; an odd cycle imposes two-torsion, and the one global relation is precisely the sum of all colors.

If some d_i≠0 let g be the gcd of the absolute d_i. When epsilon is zero the group has free rank b−1, a Z/g term and o binary terms. If epsilon is nonzero it instead has a Z/(2g) term and o−1 binary terms: one binary generator is identified with g times the surviving free generator before quotienting. If all d_i=0, keep all b free terms and kill a single binary generator exactly when epsilon is nonzero. Thus two banks with identical ranks and the same gcd can have different higher-primary parts. For example a 3-vs-1 complete bipartite component plus an odd triangle component gives Z/4 on seven unmarked colors, not two independent binary phases.

Three structural cross-links: [signed path holonomy](https://github.com/eliottcassidy2000/math/blob/9570483410d7508115b3b11d0c28f0d5b80cbab0/research/ramanujan-relative-perimeter-path-gcd-and-signed-holonomy.md) keeps a doubling test in addition to a gcd; [thermal pressure monodromy](https://github.com/eliottcassidy2000/abstract-structures/blob/193eec2a2b0953b6ac6cdfb9400e91973baa34a5/abstract-concepts/finite-linear-space-relative-hexagon-lattice.md) in its linear-space readout analogue distinguishes a global offset from locally vanishing cuts; [erased Heawood graph torsion](https://github.com/eliottcassidy2000/math/blob/04a48120501870767e0e8e21ede9d63119e46ec7/research/weil-heawood-erased-graph-syndrome-torsion-all-supports.md) gives another setting where equal index does not imply equal primary structure. These are finite presentation comparisons, not prime cancellation.
