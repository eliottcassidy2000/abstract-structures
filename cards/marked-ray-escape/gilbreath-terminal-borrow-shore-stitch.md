# Stitch the borrow shores before reading rank

**Operation.** Hold the low binary address y fixed, split at the marked carry cut, and translate the high row index by one on one side. In a width-B dyadic read this makes the high part of n−d−i identical on both shores for every bounded shift 1≤d≤r+1, except on one common circular stripe of r columns. Erase that stripe once and put it back after taking rank. A Lucas column now contributes rank one instead of two.

**Dictionary.** This is concrete port rematching for [marked matrix halves](../../concepts/marked-binary-matrix-halves/README.md) and a different operation from merely [sharing the borrow stripe](gilbreath-terminal-rank-shared-borrow-stripe.md). Reordering an existing rectangle is not sufficient: the cut moves the sampled row phase per column and uses one extra physical row. On the unchanged rectangle the high functions at addresses Q−x and Q−x−1 need not span one dimension. Keep the cut marked throughout the read and verify every possible cut, not just the best observed one.

**Test and boundary.** With U the smallest stitched rank, H+2r+1≥U for H odd skipped siblings and at most r right turns. The B=2048 tape has U=2045, verifying a permanent newest-512 bound. This counts odd tolls only and does not govern the moving middle. Carry shifts could transfer to other tensor or rival marked cuts, but an arbitrary integer fold need not be separable on either shore.

[Proof, prime replay, and small independent pulse oracle](https://github.com/eliottcassidy2000/math/blob/0c364a070980bc57be3d295b530a4e3f9ec758a7/research/gilbreath_terminal_row_stitched_lucas_rank_20261214.md)
