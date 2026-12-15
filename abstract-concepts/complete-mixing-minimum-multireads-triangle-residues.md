# Cheap-edge shapes in optimal cycle-code probes

**Aliases:** fixed complete mixing; weighted girth; distance-two charge.
**Carrier:** K_n with known parity boundary; a nonnegative integer on each edge specifies how often a named edge is read.
**Operation:** distance equals the minimum queried weight of a cycle. At distance 3r+2, compare with uniform weight r+1. A cheap edge saves one; each distance-two pair of the cheap graph forces a one-read surcharge.
**Exact equality:** for n≥5, optimal cheap components are balanced complete bipartite blocks, with exactly one one-off block for odd n. If r=0 or 1, blocks cannot contain four-cycles and hence are just pairs and a possible isolated point or three-site path. At r≥2 any such blocks work. In contrast, distance 3r+1 selects a single balanced bipartition through Mantel's bound.
**Preserves/forgets:** preserves named edge multiplicities, not an adaptive strategy or the Galois meaning of a mixing block. Passing triangles alone forgets that a cheap square may fail the distance-five test. [Derivation](https://github.com/eliottcassidy2000/math/blob/836b90bb7c8c648e7dfd3f2349a4577e654ed733/research/heraclitus_complete_mixing_fixed_repeats_all_distances_20261215.md).
