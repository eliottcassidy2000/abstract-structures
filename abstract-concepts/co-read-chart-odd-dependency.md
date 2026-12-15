# Co-read chart odd dependency

**Carrier:** named labels, actual four-label co-read charts, and a trusted mod-four cut/converse fiber.

**Operation:** a chart can separate precisely when its cut-parity is even. Find an odd subfamily of chart rows whose incidence vectors sum to zero. Such a dependency is equivalent to universal exact repair; absent it, solving A c = 1 provides a failed cut.

**Exact failure and price:** disjoint two-label ports make the chart matrix an edge incidence matrix on port parities. Bipartite networks fail. An odd g-cycle repairs with one adaptive versus 3g fixed exact seams. Each seam has a private witness; independent repeats to correct e errors and s erasures cost 3g(2e+s+1) fixed. Direct enumeration for g=3,5,7,9 checked respectively 32, 512, 8192, 131072 cuts modulo complement, with exactly 2^(g−2) private cuts per seam: force the unique equal-parity edge and the parity value for its seam type, then one phase relation among g phase bits, modulo complement.

**Usage:** test actual joint four-label visibility, not how many labels are individually visible. Test at source-selected primes only after establishing that the chart really realizes this seam; independence from the nonabelian, integral and cross-place lifting questions is essential. Connection to Gilbreath interval witnesses: a unique local address makes distinct-read fault protection impossible, but the chart incidence theorem supplies no cap or wall result.

[Proof](https://github.com/eliottcassidy2000/math/blob/725860ad821fe9b30c30a59e28847fd9a5822a52/research/tournament-paired-chart-odd-cycle-exact-repair.md).