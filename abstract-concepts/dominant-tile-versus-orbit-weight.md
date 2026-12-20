# Dominant tile versus orbit weight

**Carrier.** Cyclic lists of positive-length tiles with multiplicative gap weights. A marked phase has one list; an orbit of the cyclic list has that phase weight multiplied by its realized spatial period.

**Exact example.** In the moving sector of Rule 172, gap d≥3 has weight floor((d−1)/2). Length seven is uniquely best per unit length. For widths divisible by seven, the best marked phase has only sevens, hence period seven. For width n≥52 divisible by seven, the best unmarked orbit replaces two sevens by a 5 and a 9: the phase weight falls by 1/9 but the period becomes n. The frozen sector instead maximizes by merging all gaps into one, so having the same admissible recurrent gap language does not preserve likelihoods.

**Transfer.** Normalize each exceptional finite tile's weight by the dominant tile, retaining its length modulo the dominant length. In a maximizing correction, a proper zero-residue subcollection can be removed if every exceptional tile loses weight per unit length. Prefix residues bound the number of exceptional tiles independently of the total width. This finds an optimal multiset. It is a separate question whether it realizes full spatial period; placing the dominant tiles in a single block and all exceptions in another proves it in this example.

**Scope.** Requires a finite reduction of oversized tiles and freely reorderable feasible lists. A directed compatibility graph, physical positions, or a translational seam can invalidate the last step. Next test: replace free order by a fixed adjacency matrix and check which boundary marks can be used to exhibit the full orbit.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/4a220a20aba7ea85205fab6d46c68b9d02a7958c/research/weil-rule172-maximal-phase-versus-orbit-basins.md).
