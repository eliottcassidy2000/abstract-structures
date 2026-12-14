# Cap-free first-entry times for all starting heights

Extend [the persistent exact-terminal cooling index](https://github.com/eliottcassidy2000/math/commit/94fb982a61aa4ec5b822a6ad1be0f72c05775780). Instead of accepting height at a single final time, report the first visit to [0,H] within the given driver horizon, including visits later undone by a high driver. The same reflection law gives a persistent integer-labelled index in O(n log²(L+1)) extra operations and space, for L=H+1+Σc_i.

At the terminal time store H+1 copies of zero (remaining delay), with default ∞ outside. Let W(x) be the suffix first-hit delay. Prepend a driver c. Its new delay is

    0                         if x≤H,
    1 + W(|x−c|)              otherwise,

with 1+∞=∞. Build the labelled word by reflecting the padded substring W[1:c+1] and concatenating W. Increment finite labels by one lazily, then replace the first H+1 positions by a shared constant-zero word. This proves the algorithm by induction; these are both persistent rope operations with the same bounds as the source index. Replacing the prefix is essential: earlier hits are absorbed even if the actual dynamics would subsequently leave the target. The time-zero overwrite also permits a different threshold at each absolute time, taking L large enough for their maximum plus cumulative drivers.

Point query returns the exact first time. Store the minimum delay and the number of finite labels in each subtree. Range minimum returns the earliest hit among any given interval of starting heights in O(log(L+1)) operations. To recover the first height in that interval achieving the minimum, descend through its ordered canonical subtrees and then through the first matching one. Reversal swaps which child comes first without changing minima; adding one increases every finite minimum by one. These range queries do not assert logarithmic-time counts for arbitrary requested finite delay thresholds.

This is a fixed driver word result; the index can audit the deadlines of a finite observed diagonal, but it does not give uniform arithmetic bounds or establish Gilbreath.
