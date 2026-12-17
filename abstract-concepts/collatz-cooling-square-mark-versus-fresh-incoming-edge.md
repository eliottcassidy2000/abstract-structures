# Collatz cooling: a square observation is not a second incoming edge

**Carrier:** a positive shortcut Collatz orbit with an initial all-odd ascent and consecutive halving steps. **Marks:** the original seed n, the landing y, and the actual incoming edge. **Observation:** n+y being square survives on an explicit infinite Pell rail. **Forgotten datum:** the existence of a second incoming edge.

After k initial odd shortcuts, the r-th halving is at y=(3^k(n+1)/2^k−1)/2^r. This is 1 modulo 3 for r odd and 2 modulo 3 for r even. The actual predecessor is 2y. A fresh predecessor (2y−1)/3 cannot exist for r odd at any search depth. At r even its height must still be tested against n.

The smallest member of the displayed Pell rail starts at 7,743. The first square mark is at 11,026 (sum 137²), already above the starting height after three halvings, but only the original edge enters it. The fourth halving is the first drop. Compare [the shifted-square and two-shadow card](shifted-square-collatz-rail-and-negative-shadow-budget.md) and the [full construction](https://github.com/eliottcassidy2000/math/blob/1879b7075c18679141eacf634d87860b56ae0e6f/research/collatz-shifted-square-third-cooling-live-square-dead-join.md). Next test the even cooling landings and retain both the starting height and the actual edge. This is not a universal descent certificate.
