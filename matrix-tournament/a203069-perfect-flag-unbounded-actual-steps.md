# A perfect A203069 flag with an exact, unbounded count of actual steps

[Hadamard's bound on the union of all perfect odd differences](https://github.com/eliottcassidy2000/math/commit/3a73f3e4e0557af8661aeac761eaa8b8ce7db575) shows that these differences cannot capture a positive proportion of actual steps. His finite replay has a maximum of 15. The following is a lower construction, not a contradiction to the upper bound: **the count is unbounded even in one perfect kernel of rank one.** In fact one board supports a nested flag with exact counts at every rank.

For every U=2^k, k≥1, there are infinitely many widths q=U·2^(g−1) with the following property. For each 1≤r≤k, let H_r be the binary span of
```
2^g−1, 2^(g+1)−1, …, 2^(g+r−1)−1.
```
This is a rank-r space, and the spaces form a flag. On the board of width q, every H_r is perfect: the positive labels at the ends of every odd-XOR edge have odd composite sum. The actual greedy [A203069](https://oeis.org/A203069) edges captured by H_r are **exactly**
```
w·2^(g−1) → w·2^(g−1)+1,   1 ≤ w < U,   2^r ∤ w.
```
Their number is U(1−2^(−r)). The natural bandwidth is 2^(g+r−1)−1, and the restricted-order bandwidth is at most 2^(g+r−1)+15. This extends the [one-board arithmetic flag](https://github.com/eliottcassidy2000/math/blob/a45cdcf9ca21076a76ae2b9d9418200382384470/research/hardy_a203069_one_board_nested_seam_flags_20261213.md): the additional prime-free windows are what force genuine successors.

## Force the greedy clock near every candidate boundary

Set B=2^g and b=wB/2. We require every odd integer of the form Bw+s with 1≤w<U and odd |s|≤127 to be composite. At the base g=8 these are odd integers ≥129; choose a prime divisor for each. They are all ≤256U+127. Restrict g≡8 modulo the LCM of their orders of 2. Every chosen divisor persists and is proper for large g. This adds only a fixed number of residues per boundary, and covers Bw+1 as well as the larger windows.

Use the independently replayable [4,826-state bounds](https://github.com/eliottcassidy2000/math/blob/972b92a79c3bf312393a3b26427654f0705773d6/05-knowledge/results/a203069-sharp-window-and-isolated-prime-displacements.md): displacement at most 8 and actual jump at most 11. At position j the least unused label of the required parity lies in [j−8,j], while the previous output lies in [j−9,j+7]. Therefore if b−24≤j≤b+16, the sum of the previous term with the least unused of the required parity is an odd number in [2b−65,2b+39], so that candidate is always accepted. At the start of these steps the used labels are all at most b−17. By the end of step b−17 the least-unused choices have filled exactly [1,b−17]: the number of outputs of each parity equals the number of labels of that parity in the interval, and choosing least-unused leaves no missing smaller label of that parity. Subsequent outputs through b+16 are their natural labels. This is the prime-free reset used in the sharp-window note, positioned at a whole set of dyadic boundaries at once.

## Read the seams

Each odd element of H_r has all low g bits equal to one, so its pairs' positive-label sums equal Bw+1 for some 1≤w<U. This proves perfection. Also such a pair has its endpoints in different B/2-blocks when using zero-based addresses. Every genuine step has length at most 11, so it crosses just one such boundary and its endpoints must both lie in the forced identity interval there. It is therefore b→b+1. Its zero-based XOR is the all-ones word of length ν₂(b)+1, namely 2^(ν₂(b)+1)−1. A reflection word of this form belongs to H_r exactly when g−1≤ν₂(b)≤g+r−2. Since b=w·2^(g−1), this is precisely 2^r ∤ w. There are U−1 boundaries and U/2^r−1 excluded ones. The largest XOR difference is 2^(g+r−1)−1, and clipping displaces each retained label by at most eight, giving the positional assertion.

## Quantitative subsequence

Apply the [shifted-prime period estimate](https://github.com/eliottcassidy2000/math/commit/e7c8690eeadeeebb5e6f7f2f1b3804e9f2342580) to X=256U+127: the logarithm of the shared period is O(U log log U/log U). Choose the exponent in the prescribed class near exp(C U log log U/log U), for a sufficiently large constant C. Then, writing Y=log log q, U is of order Y log Y/log log Y. Thus for each fixed positive rank a single perfect kernel captures Ω(Y log Y/log log Y) genuine steps, all at the explicitly named boundaries, on infinitely many widths. Its bandwidth is at most O_r(q log log Y/(Y log Y)). There is no matching upper bound claimed for the count or a conclusion at every width.
