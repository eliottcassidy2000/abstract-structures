# Reset demands carry weights, not just existence bits

Pairwise disjoint physical intervals can each require several edits to become nonreset. Weighted interval scheduling is exactly dual to all these local necessary demand inequalities; prefix-optimum differences give a matching feasible solution of the relaxation. To certify a two-edit demand, precompute forward images and backward dependence domains, then update only two maps per candidate single sign flip. This keeps the shared physical column from being charged twice.

- [Exact relaxation and strengthened million-sign bounds](https://github.com/eliottcassidy2000/math/blob/cd6de956453aa52b918606d16a5696f1cb09d359/research/gilbreath_weighted_reset_packing_distance_two_20261214.md).
- [One-edit packing](gilbreath-copy-reset-packing-edit-lower.md).
- The result is a lower bound on whole-tape optimizer edit distance, not an integer wall-height statement.
