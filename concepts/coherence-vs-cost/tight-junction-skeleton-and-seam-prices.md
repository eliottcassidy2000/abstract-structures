# A tight junction skeleton and independent seam prices

Read alongside [coherence versus cost](README.md) and the [root perspective](../rooted-cycle-observations/README.md). First choose the *coherent named junctions* of a connected tight support. On a spanning tree of degree-two chains, signed transport then fixes every occupied junction up to a common factor. Only at that point do the independent path prices become compatible.

**Retain two registers.** The signed product across a path transports tight endpoint labels, but loses the price of separating them. The path also carries a lower envelope over possible seam locations: one edge joining two transported segments, or two edges bordering a zero interval. All envelopes use the same one-dimensional price parameter. Taking the sum after local minimization replaces a product of positional menus with one envelope per chain.

**Proof scope.** The [exact theorem](https://github.com/eliottcassidy2000/math/blob/a08cc73f6d21b55ff4d0eb44ede074cccada3e0a/research/erdos600_hall_cycle_rank_single_exponential_strongly_polynomial_20261214.md) gives single-exponential dependence on cycle rank for arbitrary rational two-site rows (and unaries). It is strongly polynomial in graph size for each fixed rank. A higher-arity tight equation need not have unique scalar continuation; this binary proof does not resolve that regime or Erdős #600.
