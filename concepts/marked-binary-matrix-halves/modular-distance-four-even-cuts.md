# A parity-bearing quotient proves the distance-four repair budget

With the mod-2 registered atlas intact at even order n, one wrong bit plus one erasure costs exactly **2n+2 ceil((n+2)/3)** fixed reads. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/ac6186a77ad06fa59ab52f4d58fb64bcf7d866b8/research/tied_tournament_mod2_distance_four_sharp_fixed_budget_20261214.md). The [integer balanced-cut model](noisy-individual-spectral-repair.md) has a different optimum.

Compress high-row/low-column and high-column/low-row sites into two blocks, retain their size parities, and leave at most ten degree-three sites separate. The finite replay rules out five candidate budgets. A subdivided 4-edge-connected skeleton attains the optimum and treats cuts inside either block. The transfer concerns the finite registered atlas, not global descent.
