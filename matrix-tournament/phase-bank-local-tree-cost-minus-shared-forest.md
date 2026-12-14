# Exact phase repair as local tree cost minus the maximum shared forest

Use the [intrinsic quotient graphs](https://github.com/eliottcassidy2000/math/blob/40ab4f0a7a3fb4b8c9ec6c9b51430f88fb57ed22/research/satake_phase_intrinsic_layer_contraction_and_weighted_parity_20261214.md). Write R=Σ_S(|V(Q_S)|−1), the number of probes paid if every layer has to buy all its own tree edges. Assume every original pair has one or two live occurrences (zero occurrences are irrelevant). For unit costs there is an exact positive formula:
```
optimal number of reads = R − maximum size of a set of double reads that is a forest in every quotient.
```
Thus what is saved is neither the number of shared edges in the raw union nor the total number of cycles: it is the largest family that can appear in **both** of its local spanning trees.

For the lower bound, take an optimal bank B and select a spanning tree inside each Q_S using B. Let C be the reads selected in both of their live quotients. They are local forests because they are subsets of the chosen trees. The union of these trees has R−|C| reads and lies inside B, so |B|≥R−max|C|. For the upper bound, choose maximum C and independently extend its restriction in each Q_S to a spanning tree. The resulting union uses at most R−|C| reads and is feasible. Indeed equality means the extension cannot accidentally use any additional read in both quotients, since that would give a larger shared forest. This gives a constructive normal form without choosing a dual complement.

Compute C by [linear matroid parity](https://doi.org/10.1016/0095-8956(80)90066-0) on the direct sum of **primal** graphic representations: each double read gives a linked pair of columns, and there are no dummies. The single-read columns are irrelevant at this stage; they return when extending the trees. This is an alternative exact algorithm to weighted cographic parity for unit costs, not a claim that a weighted cost has the same formula.

There is an immediate exact benchmark: the naive bound ceil(R/2) is met (at even R) iff one can assemble all local spanning trees entirely from shared reads, using both occurrences of each read. At odd R equality allows exactly one singly charged edge across the selected trees. The formula also gives a certificate of how far a bank is from the best possible sharing and separates intrinsic single-read demand from the forest obstruction in double reads.
