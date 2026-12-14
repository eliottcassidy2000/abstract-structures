# Charge each ordered wedge once across all centers

An exterior vertex with precisely two neighbors in a center's link gives two induced length-two paths in the links of those neighbors. Each receiving wedge identifies its original center and exterior vertex. Sum over all receivers first, then bound by the ordered wedges that receiver can supply. Reusing an entire receiving-link bound separately for each center loses the shared capacity.

**Test.** For regular graphs at the quadratic order boundary in the neighborhood problem related to Erdős #151, this raises the free-edge guarantee from order d²/12 to d²/4. Isolated link sites are retained as incident triangle-free edges; they cannot be used as wedge middles. A quadratic correction records concentration of those edges at the same sites. [Proof](https://github.com/eliottcassidy2000/math/blob/9527279be8d3f4d5702311138565bdada3882d65/research/erdos151_regular_free_edges_two_neighborhood_double_count_20261214.md).

**Boundary.** A nonregular graph cannot be treated as though every receiving link has a full-degree center. The cross-incidence identity then also contains degree deficiencies. Compare [exact versus noisy reads](../exact-vs-noisy-traces/README.md) for another distinction between per-query bounds and shared resources.
