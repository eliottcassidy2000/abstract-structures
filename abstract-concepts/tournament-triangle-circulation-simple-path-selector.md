# Tournament triangle circulation determines every induced Hamiltonian-path count

The [trace and marked matching cut clock](https://github.com/eliottcassidy2000/math/commit/d63029345bfd1234d44658a35ec4153174d8d4e8) has an exact consequence for the tournament selector. In the ordinary tournament chart the diagonal is already known to be zero. Take just the anchored 3-cycle traces
    t_ij = A_0i + A_ij + A_j0   (0<i<j<n).
These (n−1)(n−2)/2 integers determine the entire polynomial whose squarefree coefficient at ∏_{v∈S} x_v is the number of Hamiltonian paths in T[S]. They need not determine the labeled tournament itself.

## A constructive read
Put c_ij=t_ij−1, and let b_i=A_0i. The missing entry is
    A_ij = c_ij + b_j − b_i.
Choose any integer solution to 0≤b_i≤1 and 0≤c_ij+b_j−b_i≤1. These are ordinary difference constraints with integral right-hand sides, so shortest paths produce a solution whenever the report is consistent (a negative cycle certifies inconsistency). Complete reverse entries by A_ji=1−A_ij. Thus there is no search over the 2^(n−1) possible apex charts. This does not make counting all paths polynomial-time.

## Why the choice does not matter
Two charts of the same report differ by an integer potential gradient on every pair. Binary entries force any nonconstant gradient to reverse just a complete directed cut. Consequently the other chart only cyclically rotates the strongly connected component order and changes no comparison inside any component.

Write F_C(x) for the sum over nonempty simple directed paths inside the strong component C, with each path contributing the product of its vertex labels. Any global path is uniquely the concatenation of one such path in each of some selected components, in component order, because all intercomponent arcs go forward. Hence the full polynomial is
    ∏_C (1+F_C(x)) − 1.
The product is independent of the order. The explicit bijection for each labeled support S reorders its nonempty component paths into the new linear order, keeping all internal positions. This is more than invariance of the full count H(T): simultaneously it gives all induced supports and sizes. In particular a strong tournament has no labeled ambiguity in the anchored report.

## What it preserves geometrically
A cyclic chart change shifts the root of the condensation order while keeping its component factors. With m condensation components, each individual extra arc read is an interval test on the m gaps. The exact worst number of *fixed, fiber-dependent* extra reads is ceil(m/2) for m≥2: each interval has only two boundary positions, and all adjacent gaps must be distinguished. To attain the bound for m=2k, choose k consecutive starts and intervals of length k; the bit profiles first add each mark once and then remove each once, giving 2k distinct profiles. For m=2k−1 delete one gap from this even model and restrict the intervals, which remain realizable by component pairs. The adaptive budget stays ceil(log₂ m). Neither extra budget is needed if the output is the path polynomial rather than the chart.

For Chan–Pak this is an exact quotient for path counting, not a selector proving that all desired coefficients are reachable. It identifies precisely which chart changes are safe when a future recursion moves a cut or shifts its reference.
