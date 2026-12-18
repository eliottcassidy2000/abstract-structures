# A spare minority cell or a protected connected component

[Proof and exact Gilbreath replay](https://github.com/eliottcassidy2000/math/blob/4b9fea570c9598662006de9ecb44a82091346f64/research/gilbreath-one-erased-named-comparison-sharp-width-budget.md). A comparison is a named within-lane XOR of two binary sites. The threshold is a sum of lane minorities, not the whole tape, and each lane may complement freely.

* If the known tape has one spare unit of reserve, submit k+1 disjoint opposite pairs to certify k under any one flagged erasure.
* At exact reserve k, compare along alternating cycles on balanced lanes, or alternating paths with a spare majority vertex. The minimum jumps to 2k, except that a balanced two-site lane makes a distinct-read certificate impossible. A balanced tree shows why mere connectivity fails: deleting any leaf comparison exposes a minority-heavy component.
* With enough slack, the general one-sided read budget is k+2t+e for t wrong reports and e erasures, because two opposite-threshold codewords must have distance strictly above 2t+e. This is a fixed bank tailored to the tape, not blind discovery or recovery.

In the finite prime replay the move from width 323 to 324 changes the worst-case one-erasure bill from 208 to 105; the clean reserve at 26,312,717 rises from the exact 104 needed to 105. This transports the same graph-cut geometry from the [two-sign Moore comparisons](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2fa2da32b84c6b957b00225f14deef136cb4f742/sources/fermat-filtration-sign-gluing-moore-comparison-graphs.md), but the target is a minority threshold, not exact state decoding or approximate law gluing. Neither that comparison nor the finite scan proves the prime-2 wall.
