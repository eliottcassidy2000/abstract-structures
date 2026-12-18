# The last anchored overlap: exact ambiguity and first possible width

Extend [Euler's four-name contact orbit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5db0b07fc4f3a52bd0963dd461feb9b16397e14/sources/split-witt-nine-cube-third-contact-moment-triangle-types.md). Translate the named anchor to zero, and let v_1,…,v_m be the remaining cube words. At each coordinate record the m-bit column b, with count n_b. This histogram classifies labelled orbits exactly (translations followed by coordinate permutations). For every nonempty subset S of the m names, the weight of their XOR is the number of columns whose S-parity is odd, so these weights and the total width are the Walsh transform of the histogram in integral coordinates.

## Reading every proper XOR and missing the last one

If two histograms agree on every proper-subset XOR, including the width, their difference is precisely
```
n'_b − n_b = j (−1)^wt(b)   for an integer j.
```
This follows from the one complementary Walsh character and integrality at any even column. Conversely every such shift that leaves all entries nonnegative is realized by actual named words. The exact allowed interval is
```
−min_(b even) n_b ≤ j ≤ min_(b odd) n_b .
```
The missing XOR weight changes by −j·2^(m−1). Thus the defect is an integer interval with an exact stride, not a floating statistic, and one extra scalar reads it. This conclusion is for the fixed-width labelled cube action.

## Sharp first width with same-parity, distance-at-least-four words

Any nonzero shift must replace at least 2^(m−1) columns with the opposite-parity bank, once each. For m≥4, take exactly the bank of all even m-bit patterns versus all odd patterns. Each anchor and pair distance is 2^(m−2) in both banks. These distances are even and at least four, hence **2^(m−1) is the first possible width**.

For m=3 the bank alone has all six distances two. To raise them to four, append three common columns 011,101,110. Each of the six distances receives two more. Two common columns cannot work: four words on two coordinates cannot have all pair distances at least two (at most two words can). At widths below seven the shift can only be one unit, leaving at most two common columns. Thus four named words can first hide their triple overlap already at width **seven**, with all pair distances four. Five names first hide it at width **eight**, also with all pair distances four. In the latter case all named proper XORs, not just the ten pairwise distances, are identical.

These are physical word orbits. The mechanism parallels the [Pasch trade](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/research/hypergraph-pasch-trade-pairwise-gram-frobenius-marked-cokernel.md) (lower marginals agree), the [quartet gauge bit](https://github.com/eliottcassidy2000/abstract-structures/blob/48c431cb289157f0dd1dac8862b2789df8eb3df7/abstract-concepts/split-witt-six-mark-integral-bases-and-gauge-bit.md) (an exactly isolated register, though here the ambiguity is not vertex gauge), and the [Gilbreath Lucas bank](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/research/gilbreath-linear-lucas-one-error-with-erasure-budget.md) (retain a named binary test rather than a total). It does not count contacts in an arbitrary unlabelled board or supply arithmetic descent.
