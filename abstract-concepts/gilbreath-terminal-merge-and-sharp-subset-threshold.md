# Terminal merge: use a certified branch instead of a large forcing gap

Start with [unknown-slot prime tags](gilbreath-prime-tags-and-all-subset-obstruction.md): the tags read a realized winner patch but do not decide which candidates appear. The [sharp threshold proof](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_sharp_all_subset_threshold_terminal_merge.md) says m+1 candidates are already enough to forbid a prescribed mixed winner mask from appearing on **every** m-subset. This is exact, not a large-pool asymptotic.

| Object | Role |
|---|---|
| Delete the first or last point | Translates comparison positions in the overlap, so agreement identifies all labels in each row. |
| First row of failure | All earlier rows lie on one signed linear branch; no need to estimate every path through a fold. |
| Delete the penultimate point | Adds the last pool gap to just one input coordinate. At the rightmost comparison on a right-winning branch, that adds the same amount to the right parent and nothing to the left. |
| Rightmost input gap | Bounds each earlier nonnegative parent feeding the terminal comparison; the added gap is strictly larger by the last first-row comparison. |

Read two endpoint deletions, then one interior deletion chosen by the common first-row sign (use the penultimate for a tie). Reversal handles left wins. A fixed bank uses both near-end deletions. For any larger pool a particular nonmonochromatic mask can occur on at most m/(m+1) of the m-subsets by counting their (m+1)-supersets. The sparsity principle here is **translate overlapping tests, then perturb a single exposed coordinate on a certified branch**. This is a local real-input theorem, not a construction of a mixed actual-prime patch or a proof at the prime-3 wall.

A specified difference between adjacent marks at row r, positions i and i+1 (first comparison row r=1, zero-based positions), costs at least min(i+1,m−i−r−2) omissions: successful omissions cannot lie both at or before i and at or after i+r+3. For many such seams together, the maximum allowed deletion count is bounded by the longest interval whose endpoints do not straddle any forbidden pair. This is a capacity for overlap constraints, not a guarantee that those deletions can all realize the mask. See also the [concurrent sharp threshold proof](https://github.com/eliottcassidy2000/abstract-structures/commit/fc0b7ac14c8ded00fbe9b15e3cc540269216e15a).
