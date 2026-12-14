# A cycle of optimal packs that cannot exchange single slots

**Carrier:** maximum six-cut packs on two labelled 32-cycles with an edge load cap of two. Form a new graph on packs, with a move replacing at most two slots while preserving optimality.

**Operation:** rotate a marked two-slot packet and take a three-packet consecutive window. A single step drops one whole packet and gains another. In the local Fermat instance the cycle is exact: 64 packets, 64 banks, 128 raw slots. Each raw slot occurs in three windows. Every one-replacement vertex in this component is isolated, whereas the two-replacement component has one circular loop.

**Obstruction to transferring matroid exchange:** a four-slot overlap leaves a compatibility graph with two disjoint legal edges and no mixed edge. Full seed checks exclude all other one- or two-replacement moves. The cycle arises from coordinated replacement, not unmarked capacity or ordinary single-element basis exchange.

**Reusable proof pattern:** audit a seed without imposing protected marks, transport its exact neighborhood by the raw-slot symmetry, then prove the whole certified orbit avoids the marked slots. You need neither a globally invariant protected set nor enumeration of every optimal packing. [Pinned proof, scope, and replay](https://github.com/eliottcassidy2000/math/blob/9669533f0e42eb2ca60bd0d85f132050b769e8cf/research/fermat_phase_capacity_two_64_cycle_exchange_20261214.md).
