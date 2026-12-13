# Complement one bipartition to find all weighted cover switches

**Carrier.** Named registers with sorted cell prices and uniform adjacent demand h. One spatial sign makes the actual eight-register Rule 30 test a cycle-cover problem. The abstract transfer works on any bipartite demand graph.

**Move.** Keep selected even registers and omitted odd registers in the marked set. Edges become closure implications. The ranked costs all increase in the layer coordinate; forced-in marks diminish and forced-out marks accumulate.

**Invariant and test.** Take the greatest minimum-cost closure at each layer. An uncrossing union/intersection shows they are nested, so each vertex has one last included layer. Binary search determines the optimal cell counts without scanning h layers. Negative prices are handled by preinclusion. Checked 1,200 weighted instances against direct integer enumeration. For a specified bank size on the actual cycle, use a fixed-flow return arc in the dual constraint-vertex network instead.

**Compare.** This refines [the independent weighted layers](rule30-bipartite-layer-prices-parity-switch-penalty.md), not [the separate mixed-sign fiber](https://github.com/eliottcassidy2000/math/commit/dbf821aad50429345372b9a3503aaf0eb8d2f65f). The [Erdős #25 split-payer minimax](https://github.com/eliottcassidy2000/math/commit/cb398abe7af35bd433c8eb6a75c2d25cc8acbd1e) also preserves which side owns the marked adjacency but has no ranked complementary layers. [Exact proof, flow formulation and replay](https://github.com/eliottcassidy2000/math/blob/ae024e34167a16217bd3c44de70efa2dec132428/research/rule30-single-parity-weighted-nested-cover-breakpoints.md).
