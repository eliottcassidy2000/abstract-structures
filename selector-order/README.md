# Selector order and the price of an extra register

**Carrier.** An address i, a policy choice j, and a set of legal offset cells U(i,j). A one-register policy sees i but not the offset when it chooses j. A two-register policy is allowed to choose j anew at each offset.

**Invariant.** For a fixed address, a single choice supplies at most max_j |U(i,j)| legal offsets. Freeing the choice per offset can supply |∪_j U(i,j)|. These are different operations even when all choices have the same count. For example two disjoint sets of ten offsets give a single-choice count of ten and a per-offset count of twenty. To bound a deterministic selector across an address block, sum *after* maximizing at each address.

**Worked test.** In a five-tetrahedron pairing chart, one center selects the other pair center and singleton. Count square-offset cells for each address and each candidate center, maximize after counting that column, and then sum across addresses. This gives separate certified upper bounds for smaller- and taller-center indexing and still works if the chosen center oscillates. A per-offset relaxation buys a center the original chart does not have the right to choose.

**Composition and limit.** Adding more fixed menus buys multiple columns per address. Giving the selector a second free offset register instead changes the decision order; it cannot be evaluated by counting more copies of the original deterministic menu. The grid certificate counts triples above the number of distinct outputs, so it does not price collisions or settle unrestricted Pollock.

**Analogy, not a reduction.** The separation resembles the difference between a witness chosen once before a challenge and a witness chosen separately after each challenge in alternating verification. It gives a concrete counterexample to exchanging the order in finite counting, not a proof of polynomial hierarchy noncollapse.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/d2b367386be963581032bddc81d5302be0f2598c/05-knowledge/results/riemann_pollock_selector_order_grid_barrier_20261212.md).
