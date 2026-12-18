# Cap-three wall theorem at every parity depth

This proves the arbitrary-depth recurrence suggested by the [depth-eight transfer census](https://github.com/eliottcassidy2000/math/blob/63e57cce7cfae7ad457b4c7168329305e6b68fa3/research/gilbreath-cap-three-alternating-layers-fibonacci-to-ten-step.md), and removes the local-table verification from the [period-four classification](https://github.com/eliottcassidy2000/abstract-structures/blob/9b07a3f7e1b71e080e79e61df1352467df3380c3/abstract-concepts/gilbreath-period-four-wall-tribonacci-tetranacci.md).

**Odd-apex lemma.** In a cap-three absolute-difference triangle whose apex is odd, it is 3 if and only if every base entry is extreme (0 or 3). Otherwise it is 1.

To prove this, color the extremes 0 and the middle heights 1 and 2 by 1. Let p be height mod 2 and x be this color. The next parity is XOR of adjacent parities. The next color is XOR of adjacent colors when the parities agree, and OR when they disagree. This follows from the four possible heights, or from x=(height>>1) XOR p. An all-zero color row stays zero. A single color 1 at an endpoint of a zero row stays a singleton at the corresponding endpoint until the apex, since XOR and OR agree on a pair with one zero.

Induct on the size of an odd triangle. If its apex is 3, its two parents are a 3 and a 0. The 3 subtriangle has all-extreme base by induction. The other base overlaps it everywhere except at one endpoint. A middle height at that endpoint would yield color 1 at the other apex, by the endpoint observation, contradicting its value 0. So all base entries are extreme. The converse follows because differences of extreme heights stay extreme.

**Exact wall language.** Suppose a nonzero parity tape first becomes identically zero at fold k. This includes every finite tape (allow the terminal empty row), and every nonconstant periodic tape of dyadic period. Then a cap-three row is safe if and only if:

1. Its left entries at folds 0,…,k−1 are at most 1;
2. Its base has no run of k extremes.

Indeed row k−1 has constant nonzero parity, so is entirely odd. Its entry at position i is 3 iff the original k-cell window starting at i is all-extreme, by the lemma. The next row is all even and is safe only if identically zero, since its first nonzero otherwise marches left unchanged. Therefore the window indicator must be constant. If that indicator is all ones, the entire base is extreme; then its left edge at depth k−1 is 3, violating the shallow condition. The all-zero indicator is precisely condition 2. The proof covers the terminal-empty case too: row k−1 then has length one, and the shallow test decides its lone indicator. If the base parity is identically zero, only the zero row is safe.

This gives the k-state trailing-run transfer, with a boundary condition on just the first k entries. For any fixed infinite parity tape with that k, the counts of safe prefixes from n≥k evolve by the k-step Fibonacci recurrence once all k previous complete-prefix counts are available. In particular, reaching alternating parity at fold r gives k=r+2 and proves the conjectured recurrence at arbitrary r. It is a result about fixed synthetic parity tapes, not a proof that prime half-gap rows enter one of these languages.

For a second way to use the result, an odd wall entry anywhere in a cap-three triangle needs only one bit of nonlocal information: did its original base window contain a middle height? The even wall entries are a different question. The parity tape has not been discarded.
