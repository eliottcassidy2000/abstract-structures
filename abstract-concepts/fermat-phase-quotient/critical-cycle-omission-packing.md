# Omit slots by packing named critical-cycle cuts

**Carrier.** A fixed bank near its maximum error budget. Use the pairs of closest rows as edges of a graph on the phase labels.

**Mark.** A deleted column spends one unit on every named critical edge it separates. The aggregate size loses both the component where an edge lies and which edge has been spent.

**Move.** Pack these cuts at capacity given by the difference between full-bank distance and the target distance. Other row pairs can be dropped from the optimization only if their extra slack exceeds the number of omissions being considered.

**Two checks before search.** In each cycle, the number of edges cut by a binary column is even. If a candidate packing fills every edge of a component twice, the XOR of the selected incidence masks must be zero. The latter is stronger than matching total and component loads. With rotation symmetry, pin one required column type, then use a meet-in-the-middle XOR table for the other columns.

**Example.** In the 274177-only Fermat bank, lag 14 gives two parity cycles. At capacity two, seven omissions could only use six cuts of weight 18 and one balanced cut of weight 20; neither balanced dihedral type has the required complementary triples. Valid capacity-one and capacity-two omissions can therefore behave differently from the unmarked cut-volume bound.

**Proof and scope.** [Physical endpoint ladder](https://github.com/eliottcassidy2000/math/blob/67d19f8f90cb7bc2cd3367bdaacc2a618152d0bb/research/fermat_phase_lag14_capacity_two_endpoint_ladder_20261214.md). The cut-packing proof is local to a single raw bank. A second prime can change the critical pair set, as in the [mixed physical endpoint](https://github.com/eliottcassidy2000/math/blob/5e8a5952f4f53e0a2a94cacc4b368a20da69acf2/research/fermat_phase_physical_ceiling_critical_cycle_packing_erdos_20261214.md).
