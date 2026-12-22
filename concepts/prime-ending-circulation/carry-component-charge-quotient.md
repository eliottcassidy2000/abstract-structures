# Carry components, charge nullity, and recursive quotient

**Exact, under the stated transport condition.** [Proof](https://github.com/eliottcassidy2000/math/commit/7466f913ff4a104c2c7d56d57a6bba6cf531c7b7) follows [pure-radix carry threshold](pure-radix-carry-degree-threshold.md).

- One bit per connected carry component; all selected split and merge counts agree at each scale.
- Named boundary matrix A from gate components to monochromatic ordinary regions satisfies Ax=0. Pivot rank r reduces m components to at most 2^(m-r) candidate words, followed by layer-flow lift.
- Exact local lift: d(X)<=outcapacity(X) for every region cut. A uniform sufficient capacity condition makes macro charge equality sufficient for all choices.
- Under that condition and two opposite nonzero entries in each weighted charge column, quotient the whole system to a new weighted balance graph.
- Six-vertex witness: reverse a single ordinary unit edge to switch feasibility while preserving gate activity, weights and macro charges.
- Cross-links: [adaptive pivots](../adaptive-pivot-charging/README.md), [joint switch legality](../joint-switch-legality/README.md), [coherence and cost](../coherence-vs-cost/README.md). Scope: weighted balance relaxation, not arbitrary actual tournament split-table realizations.
