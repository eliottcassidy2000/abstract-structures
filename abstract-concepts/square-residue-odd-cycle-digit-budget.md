# An odd cycle costs a different digit at 2

**Read these together:** [singular square residues](two-square-contacts-and-singular-residue-seams.md), [one-contact-window branch budget](../concepts/square-sum-endpoints/singular-square-contact-lift-budget.md), and [graceful joint capacity](graceful-completion-four-boundary-ports-rado-obstruction.md). The graceful example loses independence when lengths share contracted components. Here residue constraints share components too, but the exact budget is a count of digits that survive by depth, not the graphic matroid rank of colored edges.

* **Carrier:** vertex labels modulo a prime power, with edge-specific depths coming from marked nonzero roots.
* **Mark:** the depth filtration on the graph, plus which components of each layer contain odd cycles.
* **Move:** choose one spanning forest from deepest to shallowest, alternate signs along it, and compress each layer to its components.
* **Read:** conditional on consistency, each remaining component digit gives one factor of p. At an odd prime, a component loses the digit if it already contains an odd cycle at that depth. At 2 it loses the digit only if it contains an odd cycle from one depth deeper, and several such descendants erase it only once.
* **Defect:** two triangles joined by a short path can pass every uniform-depth check separately, yet force different parities at the ends of that path. The proof gives explicit square-root marks modulo 16 for this failure, not just an abstract linear counterexample.
* **Scope:** this counts vertex lifts locally, not compatible roots, global rational witnesses, or integral labeling heights. Root marks zero modulo the supplied precision do not fit the single-coset reduction.

[Proof and 4,889 depth-pattern checks on math main](https://github.com/eliottcassidy2000/math/blob/29ed1747e91e0bbe3e67fb5a8cb9c41048b0b20b/research/square_sum_residue_lift_branch_budget_20261213.md).
