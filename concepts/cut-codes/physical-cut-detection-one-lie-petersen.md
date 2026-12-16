# Physical cut detection with one lie

**Source:** [Exact tetrahedral and Petersen budgets](https://github.com/eliottcassidy2000/math/blob/36cddbb7e51484214d98fff655834b9c95e2f637/research/moore-physical-cut-one-lie-exact-petersen-budget.md). Start with the [shared-edge erasure card](shared-edge-erasure-two-batch-exact-bmatching.md); switch the rivals from singleton stars to all cuts and the fault from a known erasure to an unlocated lie. These changes replace degree-cover constraints by connectivity constraints.

- Fixed menu: every cut must meet at least three queried edges. In a cubic graph every edge is then mandatory.
- All-zero feedback transcript: every queried copy must be spanning and bridgeless.
- Exactly one positive e: in other copies spanning trees suffice. In e's copy, after removing e the probe graph must be connected and the two endpoints of e must be joined by two edge-disjoint paths. A second positive rejects the center.

The tetrahedron costs 6G fixed versus 4G+2 adaptive; Petersen costs 15G versus 11G+1. Distinct triangle or pentagon edges do not suffice: a two-bit cut already fails against one lie. The natural 3→5 distinction in the [pooled cut palette](https://github.com/eliottcassidy2000/math/blob/main/research/moore-cycle-to-petersen-one-fault-cut-checks.md) is therefore not a physical-read correction theorem. An application to Collatz would require constructing actual table cells realizing these cuts; the card does not supply them.
