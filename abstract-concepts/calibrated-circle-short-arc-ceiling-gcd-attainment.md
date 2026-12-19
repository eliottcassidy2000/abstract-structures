# A gcd law for the short-arc ceiling on calibrated circles

Use the [exact calibrated-circle objective](https://github.com/eliottcassidy2000/math/blob/7017fef3ebbc98a2a5c2b1cca126edd7b0040be7/research/weil-calibrated-circle-rational-layout-solver-and-three-agreement-law.md). The odd-divisor collision examples of [this extension](https://github.com/eliottcassidy2000/math/blob/fc24eeafbc6a414859f1e016c73cb356fee47944/research/dark-circle-six-anchors-four-agreements-exact.md) come from a general gcd law.

Take N distinct anchors on a physical circle of circumference 2a. For k surviving agreements, put l=k−1 and assume 1≤l<N. The objective is the minimum of half the shortest l-gap arc and the l-th nearest *other* anchor's distance from an anchor's antipode, minimized over anchors. The first term alone gives the ceiling a·l/N. Write d=gcd(N,l), m=N/d and s=l/d. Then:

| Condition | Status of the ceiling a·l/N |
|---|---|
| m+s even, or d even | Attained |
| m+s odd and d is odd ≥3 | Supremum, not attained |
| m+s odd and d=1 | Strictly greater than the supremum |

At equality the layout is periodic with period P=2a·d/N. If m+s is even, **every** distinct d-anchor quotient works; if m+s is odd, the distinct quotient is an equality layout exactly when it is invariant under addition of P/2. This characterizes all maximizers at the ceiling. For example N=6,k=4 gives the known unattained case, and N=12,k=5 gives a sharp attained ceiling without collision. N=7,k=3 has d=1 and falls into the third case, consistent with the known value 1/4 on circumference 2.

## Proof

At ceiling, all N cyclic sums of l consecutive gaps equal their average, l·2a/N. Subtract neighboring sums: gap i equals gap i+l. Periodicity of the gap word is therefore d, and translation by a full d-gap span is translation by P. Conversely any such repeat makes the short-arc term the ceiling.

Fix a quotient anchor x. At the ceiling the open window of potentially too-close anchors around its physical antipode has endpoints x+(m−s)P/2 and x+(m+s)P/2. It has length sP, strictly less than the full circle. Its interior does not contain the anchor x itself. An open interval of exactly s periods contains l points if the endpoint phase is not a quotient anchor, and l−1 if it is (there is one copy at each endpoint). Thus it satisfies the l-th-distance condition exactly when the endpoint phase is a quotient anchor. If m+s is even, that phase is x. Otherwise it is x+P/2. A finite distinct quotient admits this fixed-point-free involution if and only if its cardinality d is even, and pairing is the only additional equality requirement.

If the phase is x+P/2 and d≥2, construct a periodic layout with nonempty small clusters near 0 and P/2, all points distinct. If both clusters have quotient radius ε/4, each center has a point of the other cluster within ε/2 of its required endpoint phase. Shrink the forbidden interval by ε at each end. The original length-sP interval contains at most l points, and if it contained l then one of the two associated endpoint-near copies lies inside an ε-strip that was removed. The shrunken interval therefore contains at most l−1. The short-arc term still equals the ceiling, and the achieved objective is at least a·l/N−ε. This proves the supremum, and does not claim a small-noise expansion uniform over the collapsing clusters.

If d=1, a sequence approaching the ceiling has a convergent subsequence of normalized cyclic gap vectors. Every l-gap sum in the limit equals the average; with d=1 their differences force all individual gaps equal and positive. For the regular layout and m+s odd, the open antipodal window at the ceiling has l anchors strictly inside, so the objective is strictly below the ceiling. At this distinct limit, order statistics of distances are continuous. Contradiction. No formula for the lower optimum in this remaining case is asserted.
