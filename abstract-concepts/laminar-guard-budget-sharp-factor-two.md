# Laminar guard budget: two prices on a core tree

[Proof and sharp construction](https://github.com/eliottcassidy2000/math/blob/f9350265c108a1549d0dfa939134aef0e95e0a89/research/erdos25-laminar-divisor-guard-sharp-factor-two.md). For a laminar congruence core with independent private phases, a whole-row divisor guard bank costs at most twice the Haar mass of the forbidden union, and the ratio approaches two on full-depth trees that retain all but one child per parent at each level.

**Inputs.** A core node retains its physical modulus (the price of buying that entire cylinder), its sum of reciprocal private phases, and disjoint child cylinders. Under CRT its own avoid probability is at most exp(−w), where w is the sum of those reciprocals.

**Transfer.** Pay the lesser of one guard at the node or its row prices plus the child costs. In normalized units, if the child union has mass v, the cost is bounded by min(1,w+2v), while the Haar mass is at least 1−exp(−w)(1−v). The bound is sharp because both resource ledgers recur across the same missing-child fraction, but with different updates. Paying for overlapping original rows separately can cost more.

**Relation to witness banks.** [Whole-word prime-gap certificates](https://github.com/eliottcassidy2000/math/blob/29ac588ff258e5450ab2ddd9e710873d0f7a2434/research/erdos-gilbreath-row60-whole-word-2195-prime-witnesses.md) similarly distinguish a legal compressed certificate from the cost of its individual observations. The objectives differ: Gilbreath uses an interior witness to kill a finite word; this tree lemma buys a containing divisor cylinder to cover each original row and bound delayed membership. There is no proposed identification of prime gaps with congruence cores.

**Limits.** This is not the unrestricted Erdős #25. Crossing cylinders lack the disjoint-child update; an intersection modulus can also be too large for the integer activation at hand. A summable countable union of laminar families is covered, but not an arbitrary decomposition into such families.
