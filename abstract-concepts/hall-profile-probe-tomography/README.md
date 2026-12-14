# Hall-profile tomography

**Problem:** An oriented bipartite contact chart will later be tensored with an unspecified second chart. Which count record must be retained to recover maximum compatible pairings?

**Operation:** Repeatedly remove the inclusion-maximal source set minimizing the ratio of its neighbors to itself, recording each paired block (a,b). The slopes b/a are strictly increasing. In the tensor of two oriented charts the exact matching number is the sum, over paired blocks, of min(ac,bd). Uniform-marginal couplings supply the lower matching; the ordered slopes give a vertex cover of the same size.

**Minimality for this query:** Complete bipartite probes of source/target sizes (q,p) give the scaled function F(p/q)=Σ min(a,b·p/q). Its kinks recover a/b, and their slope jumps recover b. Thus the ordered block list is exactly the information retained by all possible external savings tests. When the chart has bounded shores H, ratios with numerator and denominator at most H plus one endpoint beyond H suffice. This is not reconstruction of the original contact graph.

**Examples and scope:** [Tensor Hall formula](https://github.com/eliottcassidy2000/math/blob/11659170d5aa7078da91cc09eb8f1eb9e6994db2/research/erdos600_hole_component_tensor_hall_witness_compression_20261214.md); [tomography proof](https://github.com/eliottcassidy2000/math/blob/113b963e4ecd3b5a780ae880078ffa5a473c6f25/research/erdos600_hall_profiles_star_probe_tomography_20261214.md). For Erdős #600, the record describes cross-component exterior witness reuse, not the within-component conflict-coloring problem or the extremal separation. A single balanced probe is the analog of an unmarked output count; changing the partner's ratio reveals the information needed for composition.
