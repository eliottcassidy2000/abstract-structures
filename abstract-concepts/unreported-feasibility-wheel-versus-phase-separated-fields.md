# Unreported feasibility versus reported phase support

For a set of candidates X and report map f:X→Y, a second map can serve two mathematically different purposes:

1. **Refinement:** Give the observer (f,g) and split fibers of f by g.
2. **Feasibility:** Restrict X to a valid subset A decided using g, but still give the observer f alone. This can remove entire possible reports, or remove one side of a witness pair, without adding report coordinates.

## Two exact tests

- [Prime-gap full-sign twins, sharp span 84](https://github.com/eliottcassidy2000/each-problem/blob/0e5263043c6a98316ec88fe24446896d35830b9c/gilbreath/four-gap-mod10-full-sign-twins-sharp-prime-span84.md). The reported residues are mod 10. Mod 3 is a feasibility wheel that rejects every shorter cap-crossing pattern, not a shared read. The two sharp witnesses are in fact in opposite nonzero starting classes mod 3. Refining the report to mod 30 would separate this particular pair. This extends the earlier [wheel twins and critical deletion](https://github.com/eliottcassidy2000/abstract-structures/commit/862bd39ff4ff68eba8e895d8437cbd18dbd0b98e).
- [Project 03 phase-exclusive powered roots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6fd1732dfca86e3d704a94a3c61d705093b5089d/sources/project03-pairwise-disjoint-phase-fields-sharp-quadratic-order.md). Requiring all L named phase fields to be nontrivial and pairwise intersect only in Q is a constraint on feasible recurrences. Inside that class, reporting the phase is essential: each nonrational powered base is supported on just one phase, and inversion requires all L original root positions. The precise cost is order 2L². Compare [Lucas phase and intrinsic support closure](https://github.com/eliottcassidy2000/abstract-structures/commit/81686f01faab2418478036b881d4e6d653d927e2).

Search rule: before purchasing another bit or claiming one is unnecessary, specify whether the new information refines a candidate's report, restricts which candidates are possible, or does both. A modulus may serve either role independently. These examples are not reductions between Gilbreath and the recurrence zero problem.
