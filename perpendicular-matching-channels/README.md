# Perpendicular matching channels

- **Carrier:** Two scaffold-marked tournament tilings encode the upper and lower triangles of a binary matrix. The n common short chords in the weak-triangle codec hold one shared seam. Column reversal moves those chord labels from the diagonal to the anti-diagonal.
- **Move:** Decode to a layered relation and insert the actual middle matching. A straight junction composes AB; a reflected junction composes ARB. Re-registering the two adjacent charts coherently cancels that insertion.
- **Invariant:** One alternating square in the union of the two matchings contributes one independent difference channel. For reversal, the full difference is (AZ)(ZᵀB), one column of Z for each mirror pair. The unchanged center at odd width contributes none.
- **Worked test:** At even width two reversals with a permutation-only middle layer produce an alternating-loop product and leave at least two dimensions fixed. A branching binary middle layer reaches full discrepancy rank. This distinguishes literal tile carriers even when the same matching diagram is available.
- **Scope:** Applies to marked input/output frames. It does not imply that the operations survive an unlabelled metagraph quotient. In characteristic two the difference has the same rank but an eigenspace splitting is not valid.
  
[Proof, rank and typical-input bounds](https://github.com/eliottcassidy2000/math/blob/9122a71b7e6bae45b42685e3f9288eb00dabf8b2/05-knowledge/results/tournament-matrix-perpendicular-seam-multiplication.md).
