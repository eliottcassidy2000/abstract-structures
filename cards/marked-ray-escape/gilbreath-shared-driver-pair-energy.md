# Fold multiplicities give an exact shared-driver pair energy

Combine the [two-track straddle budget](gilbreath-common-driver-straddle-budget.md) with the [linear jump representation of seed multiplicities](https://github.com/eliottcassidy2000/math/blob/320a8a3995df3373865f0ceb55adc78b98a8f0dd/research/gilbreath_multiplicity_of_residue_interval_folds_20261214.md). Retain original seed labels after their heights merge. For a batch's heights x_i define E=Σ_{i<j}|x_i−x_j| (multiplicities are included, and merged labels contribute zero). A common integer fold about b satisfies exactly
```
 E_before−E_after = 2 Σ_{h≥1} L_b(h) R_b(h),
 L_b(h)=# {i:x_i≤b−h},   R_b(h)=# {i:x_i≥b+h}.
```
Each opposite-side pair spends twice its nearer distance from b. Expanding that minimum as a sum over h gives the product of the two tail counts. Pairs on the same side cost nothing. This is a joint second-order charge, but it does not assume pairs can be optimized separately. The common driver and its two marked tails determine the entire mixed response.

Consequences:
- The h=1 term is twice the number of named strict straddles, simultaneously. Integrating all h records the extra losses missed by the count of straddles or by the parity of each pair.
- For a continuously congruent batch at modulus M, measure distance in units lcm(M,2) on the initially congruent pairs. Even when the extremes change their identities, each nonzero fold loss is a whole unit for each such pair. This recovers the aggregate pair-split bound while telling exactly which driver depths carried the expense.
- On the compressed step-M run representation, tail counts are piecewise affine on quotient grids. The left and right threshold shifts can cut at different offsets within a period; split by those at most two residues, then sum a quadratic over each run interval. This evaluates the exact energy loss with a linear sweep of the jump lists, independent of the seed width. For the modular filter itself, first evaluate the fold on all retained labels, then account for discarded labels separately. Since their pair contributions are nonnegative, filtering cannot increase energy.

Example: for heights (1,1,3,6) and driver 4, L(1..3)=(3,2,2), R(1..3)=(1,1,0), so E falls by 10. The duplicates genuinely count twice in the left tail; collapsing them to an unweighted interval loses this charge. Exhaustive independent check tested 27,300 ordered batches of size 1–6 on {0,1,2,3} with centers 0–4 against direct sums of pair distances.

The checkerboard version of the four-vertex XOR cue counts whether two readings separate. Here the nested cuts record how far their two named heights straddle the same driver. This treats actual tracks once their right tape is fixed; it does not supply that right tape or prove the anchored prime-wall inequality.
