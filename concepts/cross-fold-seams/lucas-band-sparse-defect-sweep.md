# Sparse defects evaluate a Lucas band without expanding its terms

Use the [cap-three single-band theorem](https://github.com/eliottcassidy2000/math/commit/c8275767cd0f4728c4504ca8832efb25c0b3f489) and the [cut geometry](interval-polynomial-cut-tomography.md). For width n, interval length a, and m=n-a, the high bit is the parity of surviving windows of length a whose starts are bitwise submasks of m.

**Proved.** With a sorted list of k nonextreme positions, the exact high bit takes O(1+k log(n+1)) operations on O(log(n+1))-bit integers, given a. No need to list the 2^popcount(m) windows, visit the nested triangles, or handle their overlaps as independent. The parity of the killed windows is obtained by:

1. A defect at position d kills precisely the starts in [max(0,d-a+1), min(m,d)], intersected with the submask set. Merge these intervals **before** counting: a window hit by two defects is killed once, not twice. The endpoints are already monotone in d and merging takes one pass.
2. To count submasks in [L,U], take the difference of ranks R_m(U)-R_m(L-1), where R_m(x) counts submasks at most x. For x<0 use zero. Read the bits of x from high to low. At a 1 bit j of x, the branch with a zero there contributes 2^popcount(m mod 2^j) submasks with the already matched prefix. Continue down the equal branch only if m has that 1. Add one if the entire equal branch survives. Precompute the counts of lower set bits of m, or read them from m as each rank query scans it.
3. XOR the parities on the disjoint merged intervals, then XOR the all-extreme high bit (one exactly for m=0).

Example: a=36, m=6, so the selected starts are 0,2,4,6. A defect at site 2 kills starts 0 and 2; another at site 4 kills 0,2,4. They jointly kill three, not five or the symmetric difference. The apex high bit becomes one with these two defects. In the [actual 42-site prime repair](https://github.com/eliottcassidy2000/math/commit/c8275767cd0f4728c4504ca8832efb25c0b3f489), there are sufficient known nonextreme entries to kill all four windows instead.

**Partial marks.** The same merge supplies a cheap sufficient certificate of zero if the *known* defects already hit every selected start. Another easy certificate: partition the still-possible windows into equal products after removing pinned extreme positions and discard pairs. The count above is for a complete defect list, not a general claim that unseen marks cannot matter. The single-band and actual magnitude-cap hypotheses are still necessary.

Exact check compared interval merging and rank queries with literal enumeration for m=0..127, a=1..65 and twelve deterministic defect patterns per pair (99,840 checks).
