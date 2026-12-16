# Grid trades share one unchanged rectangle

For two valid labeled Moore-57 grids, a changed cell gains and loses s neighbors. Unchanged rows and columns require pairwise cancellation, and the same two gained/lost neighbors cannot use different intermediate cells. This forces at least s max(0,U+V−s+2) distinct paired cells inside the U by V unchanged rectangle. The bound gives R+C≥66 for changed row and column counts, and R=30 requires C≥47.

[Proof and finite boundary replay](https://github.com/eliottcassidy2000/math/blob/9143f757d24e1b5e527132d197cf7efc6edc19d1/research/weil-moore57-grid-trade-coupled-unchanged-lines.md). Distinct from balanced-half mixing within one grid; bounds are necessary and not claimed attainable.
