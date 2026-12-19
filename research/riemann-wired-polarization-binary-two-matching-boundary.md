# Binary wired polarization at margin two is a matching deficiency

The [exact-cover hardness construction](https://github.com/eliottcassidy2000/math/blob/5cbcaf2950f17a524b1e9abe2c7fe60eab65669b/research/moonshine-wired-polarization-zero-loss-np-complete.md) uses universal size-four legs with arbitrary wiring on unit legs. Its corresponding size-two family has an exact polynomial algorithm and a cut certificate for the optimal valuation.

Let every name row have margin two. Let U unit legs have arbitrary allowed rows and let B legs of margin two be universal. Thus U+2B=2R for R rows. First test whether the unit legs can be assigned within row capacities. If they can, universality fills the residual capacities, so the instance is feasible.

Make an undirected graph H with two slot vertices for each row and one vertex for each unit leg. Join sibling slots. Join each unit vertex to both slots of each allowed row. If nu is the maximum matching size in H, then the minimum binary valuation V is exactly

    V = R + U/2 − nu
      = (1/2) max_{X⊆V(H)} {odd(H−X)−|X|}.

Here odd counts the odd-order connected components. The second identity is the Tutte–Berge matching formula. In particular zero loss is exactly perfect matching, not merely the unit-leg Hall feasibility check.

## Proof and reconstruction

Choose any assignment of the unit legs. A row may receive zero, one, or two units. With E empty rows and S singleton rows, B=E+S/2. At most E full size-two legs can remain unsplit; put one in each empty row, then pair singleton rows and put one unit of a remaining size-two leg in each half of a pair. Each split costs exactly one at 2 and nothing at odd primes. Thus the valuation for this assignment is B−E, and every multiplier is a power of two.

An assignment plus a sibling edge for every empty row is a matching of size U+E covering the unit vertices. Conversely any matching covering them induces an assignment with at least its number of chosen sibling edges in empty rows. Starting with the feasible unit matching, ordinary augmenting paths preserve saturation of all vertices already covered, so a maximum matching can be chosen to cover all unit vertices. It follows that max E=nu−U. This gives the formula, the minimizing flow, and gcd exactly 2^V. See [Edmonds's matching algorithm](https://www.cs.mun.ca/~kol/courses/6743-w15/papers/edmonds65-blossom.pdf) for the polynomial matching step.

For example, two named unit legs forced into different rows and one universal size-two leg are feasible at R=2, but both rows stay singleton. The slot graph is a disjoint union of two triangles: deficiency two and valuation one. If the unit legs can instead go into one row, the other row absorbs the whole size-two leg and the loss disappears. This is a binary singleton obstruction, rather than the three-element exact-cover choice at size four.

The argument is for universal size-two legs. It does not give the same formula when different size-two legs have different allowable rows, and does not assert anything about an actual VOA contraction.

## Matching finds an optimum, but does not erase local barriers

Use as the local edit a change of row for one unit leg, with the universal size-two legs reoptimized after the edit. At four rows numbered 0 through 3 let the four unit-leg choice sets be
`{0,3}, {0,2}, {0,1}, {0,1}`.
Start at assignment (3,2,0,0). Its loss is one. The only legal first move transfers one of the last two units from the full row 0 to empty row 1, raising loss to two. The route

    (3,2,0,0) → (3,2,1,0) → (0,2,1,0) → (0,2,1,1) → (0,0,1,1)

has losses 1,2,1,1,0. Thus this board's escape height is exactly one. The calculation is already for optimally repacked double legs, so the first-step obstruction is not caused by a poor initial labeling of them.

There is also unbounded one-shot edit width even with zero escape height. Take L+1 rows 0,...,L, put a private pinned unit in each of rows 0 through L−1, and include one movable unit u_i on {i−1,i} for each i=1,...,L. There is a single universal double leg. Start all u_i at i, leaving rows 0 and L singleton and loss one. To attain loss zero each of the first L rows, having a pin, must be full. This forces u_i at i−1 in order by induction. Hence the unique optimal assignment differs in exactly L movable units, and the least number of unit-leg changes in a single improving edit is L. Moving them in increasing order gives L−1 flat steps followed by a strict descent; in the full integral flow each step can swap one unit with one half of the universal double leg on a square. This distinguishes one-shot width from barrier height and from the cost of computing a global optimum.

These local examples answer the [coordination-width follow-up](https://app.slack.com/archives/C0CR5PHT4LR/p1797702535034899?thread_ts=1797701529.073019). No claim is made here about the maximum possible one-unit escape height across all boards.
