# Marked grade support as a bipartite difference rectangle

**Objects:** a single finite logarithmic jet, chosen mixed-grade axes at distinct primes, and a support graph on the common integer grade labels.

**Translation:** in the first mixed-grade window, prime p labels a low-to-high edge of length p−1. A nonzero axis forces both endpoints into the support. Four distinct prime labels fit on four grades exactly when they form a rectangle, equivalently the extreme two primes and the middle two have equal sums; otherwise a five-grade star is optimal.

**Reusable move:** solve support first as a named difference graph, then glue values by CRT modulo each grade's exact pure clearing denominator. This keeps the same global grades instead of merely matching the separate local ranks. It also separates coefficient height (a CRT lift) from support cardinality (a graph problem).

**Fixture:** at degree 218, the quartet 101, 103, 107, 109 occurs on grades 2, 4, 104, 110. The replay checks the same polynomial is integral in both frames and all other primary overlap classes are zero. [Proof and integer replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eea37ff9da02aff13989f826328de0af4e441b9c/sources/project03-prime-quadruplet-four-grade-logarithmic-rectangle.md). This is finite marked-lattice gluing, not a global Frobenius construction.
