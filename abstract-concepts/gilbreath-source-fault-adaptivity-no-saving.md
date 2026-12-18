# Feedback cannot beat the surplus-reserve comparison budget

The [redesigned Petersen observer](https://github.com/eliottcassidy2000/math/blob/801bbe2ba9cf9c9a5ab44d9ad169bb7f4c85e777/research/project-zeros-petersen-redesigned-local-fault-observer.md) saves reports by feedback. For the [Gilbreath known-word reserve test with source faults](https://github.com/eliottcassidy2000/abstract-structures/blob/c24488cc2d7de59298ec1fdb3ec4c7b05ced5ecf/abstract-concepts/gilbreath-vertex-fault-and-pair-fault-reserve-margin.md) an analogous saving is impossible in the surplus regime.

Let the known clean word have reserve R, the sum over named residue classes of their minority counts. Accept this word and reject all clean words of reserve < k, where k≥1. A query is the XOR of two sites in one class, possibly chosen from earlier replies. Up to s unknown source bits may be flipped once before all queries, and up to t report errors and e known report erasures are allowed. These budgets apply separately to each possible clean word.

**Every deterministic feedback tree needs worst-case depth ≥ k+2s+2t+e.** If R≥k+2s+2t+e, disjoint unequal pairs attain it without feedback. The result also applies to a zero-error randomized protocol with the same bound for each realized tree. It does not price intermediate surplus R<k+2s+2t+e beyond the lower bound.

## The two-ended transcript

Pad a depth-M tree after any halt so all paths have length M. Reserve its last t queries for the bad word to choose. On the preceding prefix, erase the first e reports, force the next s reports to zero, then answer truthfully from one source-corrupted version x' of the known word. If a stage is longer than the available prefix, truncate it there.

To define x', first follow the erased and zero prefix. At most 2s sites are touched by the queries answered zero. Make all touched sites have one common bit by changing at most s original bits (choose the majority bit on those sites). Thus the forced zeros were honest under x', and its source flips are now fixed. The erasures were flagged and use at most e slots.

Now omit up to t of the remaining truthful prefix reports, leaving
`h = max(0,M−2t−e−s)` truthful reports **after** the zero block. The omitted reports are not publicly erased; they will be the bad word's possible lies. Keep the actual zero-prefix queries in the surviving graph. For components containing a touched zero-prefix site, the number of vertices of the opposite bit of x' is at most their number of kept post-prefix edges. To see this, root a spanning forest at all touched sites: each opposite-bit vertex must be reached by a distinct edge not in the zero block. Other components have minority count at most their number of edges, all post-prefix. Therefore the sum of the component minority counts is at most h. By independently orienting components in each residue class, some completion z agreeing with the kept reports has reserve ≤h.

If M<k+2s+2t+e, then h<k+s. Change at most s minority bits in z to obtain a clean word of reserve <k. Its source corruption back to z makes it compatible with the whole prefix, using at most t lies on the omitted reports. On the last ≤t queries follow z exactly, allowing their addresses to depend on all earlier responses. In this suffix the known word under x' uses at most t lies. Both worlds therefore realize the same entire transcript, impossible for a valid tree.

The roles of the two lie blocks differ: the bad word pays for discarded prefix checks, and the known word pays for the suffix chosen by the bad word. Source bits are charged before either transcript, not per comparison. This certifies a known parity reserve and does not establish that actual prime tails provide the required reserve or that the unsigned wall cools.
