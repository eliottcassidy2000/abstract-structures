# The last unsafe append at every terminal cap has a logarithmic skyline

[Neményi's ordered suffix law](https://github.com/eliottcassidy2000/math/blob/c33c42559a0c5fc0b7f847cdaa17f7e3fa6ba59b/research/gilbreath-terminal-safe-gaps-ordered-suffix-budget.md) gives the last hole for a fixed terminal cap. The entire family of last-hole queries has an exact, much smaller state than the full fold function.

For a finite old right edge a of nonnegative integers put S=Σ_i a_i, s_i=Σ_(j>i) a_j, and e_i=a_i−s_i. Scan from the right and retain precisely the **strict positive record excesses** e_i, along with their suffix sums s_i. Together with S, the resulting ordered pairs (e_i,s_i) are necessary and sufficient to answer the last-hole query for every terminal cap B≥0. The pair at depth i is used exactly for B from the previous retained excess up to e_i−1 (the initial previous excess is zero). The largest unsafe input in [0,S+B] on that interval is S−2s_i−B−1; after the final record there are no holes.

The representation is exact up to equality of the query function at fixed S. The suffix sums at successive retained positive records strictly increase. Therefore successive pieces have different values of L(B)+B; the breakpoints recover the retained e_i, and the piece values recover s_i. This is the minimal **information** represented by the complete last-hole profile, not a claim about the shortest implementation of every individual query. It cannot reconstruct all unsafe gaps, all apex values, or the state after another append.

## Sharp maximum number of records

A right-to-left record numbered j has excess at least j. Its inclusion raises the suffix mass from s to 2s+e. Nonrecord entries can only increase mass. Starting from zero, k records therefore force
```
S ≥ Σ_(j=1)^k 2^(k−j) j = 2^(k+1)−k−2.
```
This bound is attained with exactly k entries by taking record excesses 1,2,...,k from right to left and defining each entry as the existing suffix mass plus that excess. Any larger specified total S can be reached by adding the surplus to the leftmost entry, preserving every record. Hence the exact maximum at total S is the largest k with 2^(k+1)−k−2≤S (also zero when S=0). The count is logarithmic in total height, regardless of the number of columns.

## Bit complexity of answering every cap

There is an O(log²(S+2))-bit encoding from the record bound and bounded integer entries. This order is sharp even when S is known. To see it for an unbounded sequence of common totals, take an integer R large, k=floor((log₂ R)/2), and choose each of the right-to-left record excesses at stage j from {(j−1)R+1,...,jR}. Every sequence gives a valid profile. The final suffix total is at most 2^k kR. Among R^k possibilities some common S therefore has at least R^k/(2^k kR+1) distinct profiles. Since log S=O(log R) and all chosen excesses are recovered from the profile, this needs Ω(log² S) bits. If prime-wheel admissibility is also desired, the right edges can be realized by the positive backfill construction and a common wheel scale at that fixed width. The Ω(log² S) claim is for integer folds before such scaling, not for counting distinct actual consecutive-prime histories.

This connects the [old-edge predictive-state lower bound](https://github.com/eliottcassidy2000/abstract-structures/blob/4e6d37d0352e6f3b5271907b8ba8c0cad80bdf1d/abstract-concepts/gilbreath-exit-apex-predictive-state-lower-bound.md) to a smaller target: asking for the last hole at every cap still forgets most of an edge when its total is small. It is also separate from the [prime handoff's last-height crossings](https://github.com/eliottcassidy2000/abstract-structures/blob/aea89cb1af7fbff0252a39c486b17ae0dc488bca/abstract-concepts/gilbreath-actual-prime-full-last-crossing-regeneration-collision.md), which mark old heights, and from the [intermediate-cap fragmentation](https://github.com/eliottcassidy2000/math/blob/6c3defd3e20cb258deeffdee278819bed3c587c7/research/gilbreath-cap-safe-gap-sharp-fragmentation.md), which tests all carries, not just the last one.
