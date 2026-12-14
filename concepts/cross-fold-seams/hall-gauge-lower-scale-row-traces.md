# Scale gluing retains crossing row traces

**Input.** A positive hyperedge-output matrix, with one shared gauged coefficient per unmarked row and a separate physical error budget at every column.

**Operation.** At fixed error, multiplying each column budget by its unknown positive mass gives a linear feasibility problem. To repair a limiting zero scale, recurse on that set, keeping the nonempty trace of *every* row meeting it. Use the scaled trace row coefficient on the crossing row: the small-scale coordinates keep exactly their traced costs, and the large-scale coordinates pay less than the full charge already recorded in the zero-scale limit.

**Failure if forgotten.** A crossing row can have multiple endpoints even after restriction to one side. Erasing it as though it became a unary term can make conflicting ratios disappear.

[Proof and smallest trace example](https://github.com/eliottcassidy2000/math/blob/e1a2bad7a891e627491ac4e59ed995167f6255a3/research/erdos600_hall_gauge_attainment_higher_valence_20261214.md). This optimizes proxy construction for arbitrary arity; it does not turn the arbitrary-arity leakage minimization into a pairwise cut.
