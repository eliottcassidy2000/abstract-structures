# Pure-radix carry degree threshold

**Exact, for the weighted balance relaxation.** [Proof](https://github.com/eliottcassidy2000/math/blob/48d42e97a035db0ceb203def5aaf0075c3b727f7/research/kaczynski-pure-radix-carry-degree-threshold-binary-circulation.md) extends [weighted cycle coordinate ideals](weighted-cycle-coordinate-ideals.md).

- Marks: given arc directions, selectable arcs, weight c*b^j, exact divergence.
- Up to degree b, radix uniqueness makes every layer separately conserved. Nonzero ambiguity iff a single-weight directed cycle exists.
- At degree b+1, the sole mixed-layer gate is b equal legs merging into one next-weight leg, or reverse. Existence is NP-complete there via an exact-cover compiler with polynomial weights and one return edge.
- At most g available carry gates: enumerate their activity, then solve independent integral unit-capacity layer flows. Exact 2^g polynomial algorithm.
- Pure powers of four first allow carrying at degree five. Compare [curvature and duality](../curvature-and-duality/README.md), [same-address descent](../same-address-descent/README.md), and [guarded ternary allocation](../guarded-ternary-allocation/README.md). Actual tournament split-weight realizability and any Erdős #151 transport remain separate.
