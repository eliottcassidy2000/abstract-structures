# Charge a neighbor comparison to the larger carry

A marked gap has a geometric shadow on one side, but the other side can begin with a larger carry. Charging each pair to the larger gap makes the normalized comparison bounded. A run of increasing opposite-side carries is not charged here; after that run stops, a fixed number of nearby gaps lie in a bounded suffix block. The surviving charge is precisely the geometric shadow.

For the balanced chord-palindrome code this gives limiting Pearson correlation 2^(-h) at every fixed rank lag h under the gap-square saddle. It requires ordered comparisons and does not follow from the adjacent-gap histogram. [Proof, conditions, and finite replay](https://github.com/eliottcassidy2000/math/blob/5782aab468c97d31b8ef9bad72e5725c8c1d6d00/research/chord-palindrome-fixed-lag-correlation-dyadic-law.md).
