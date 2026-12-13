# Odd-link blowups: a small cyclic deficit pays for few edits to exact equality

**Start from the atlas.** The [Farey gluing card](farey-odd-link-parity-two-fano-registers.md) separates local link optimality from surface charge. The [one-port equality theorem and local near-equality test](https://github.com/eliottcassidy2000/math/blob/968d015aeaddd184bd93df555a28b116d8193c5c/research/erdos600_odd_link_blowup_one_port_entropy_20261213.md) classify an extremal clone by which link bit may vary. The new step is to repair those local types simultaneously, not merely round each star independently.

**Theorem.** Fix a finite closed simplicial triangulation H with odd-degree links and an orientation attaining f−v/2 cyclic facial triangles. In its balanced t-clone blowup, let C be the number of cyclic lifted facial triangles and define Δ=(f−v/2)−C/t³. There is an exactly optimal orientation within O_H(Δ^(1/4)t²) edge reversals, uniformly in t. Here exactly optimal includes nonuniform lifts. For the mod-seven Farey host the target is 44t³. This is a fixed-host orientation stability result, not an unrestricted Erdős #600 bound, and does not assert the fourth-root exponent is sharp.

## 1. Approximate a star by a legal port type

Fix a concrete clone x over a vertex of degree d. Choose one representative independently and uniformly from each neighboring fiber, and draw the d incident bits in cyclic order. Let δₓ be the expected number of defects above one, divided by two. Each row with at least three defects contributes at least one to that expectation. Let qᵢ be the smaller probability for the two choices at slot i, breaking majority ties arbitrarily.

For any two slots i,j, condition on every other slot. At least one corner of their binary square is not a one-defect row, by the one-port rule. Its conditional probability is at least qᵢqⱼ. Consequently δₓ≥qᵢqⱼ and every minority probability except possibly the largest is at most √δₓ.

The all-majority row occurs with probability at least 2^(−d). If it is not legal, then δₓ≥2^(−d), so an arbitrary one-defect row makes at most d=O_d(√δₓ) errors in expected star slots. Otherwise consider leaving the largest-minority slot free. If its flip is still legal, this is a legal one-port type, and the sum of mismatch probabilities outside that slot is at most (d−1)√δₓ. If its flip is illegal, that flipped majority row alone gives δₓ≥q_max·2^(−(d−1)), so keeping the majority row fixed costs at most d·2^(d−1)δₓ, or at most d·2^(d−1)√δₓ when δₓ≤1. For δₓ>1 use the trivial bound d. Thus every clone gets a type with expected slot mismatch O_H(√δₓ).

The sum over host vertices of δₓ averaged over their clones equals Δ: each lifted transitive face contributes two defects, and each lifted cyclic face contributes none. A star-slot mismatch probability counts t actual edges when multiplied by t. Cauchy–Schwarz therefore bounds the number of edges violating at least one of their endpoint templates by B t², with B=K_H√Δ for some fixed K_H>0. Every type specifies, at each neighboring fiber, either one direction or both allowed directions, and all rows in its box are legal.

## 2. Repair the templates jointly

Two endpoint types at adjacent host vertices clash only if both require opposite values for the same bit. A clash between two type classes of sizes u,w forces all uw cross edges to violate at least one endpoint. Discard at each host vertex every type class of size at most √B t. No retained classes clash. There are only finitely many types per host vertex (at most 6d); for sufficiently small Δ at least one retained clone remains in each fiber, and O_H(√B t) clones total are discarded.

On retained clones, reverse only the edges violating a template, choosing an orientation in the nonempty intersection of its endpoint permissions. Every retained clone now has a legal type. Reinsert discarded clones by duplicating any retained clone at the same host vertex; on an edge between two replacements pull back the bit of the corresponding retained pair. No edges run within a fiber, so duplication creates no additional condition. Every transversal of the restored orientation is exact, hence so is its cyclic count. The cost is O_H((B+√B)t²)=O_H(Δ^(1/4)t²). If Δ is above the small fixed threshold, a uniform optimal copy is within the same order of edits by increasing the host-dependent constant. When Δ=0 no changes are required.

## Reusable comparison

The survival data are **local finite types and their pairwise compatibility**, not one rounded host orientation. Small templates should be discarded only after checking which contradictions would force a whole biclique of errors. This mechanism upgrades a near-equality readout to exact global gluing when the move has finite endpoint types, opposite-end constraints only, and unrestricted duplication within a fiber. It does not automatically transfer to the seven-position Fano linearity test or to hyperedges with three-way constraints.
