# A band-preserving seam is a conflict order

**Object.** A supplied finite set of feasible pairs (left arm, right arm), each with signed difference in an interval.

**Operation and observable.** Give original compatible pairs shared keys, pool each arm independently within a key, and cross-join. Preserve the output band, not the original pairs.

**Lost information.** Separate marginals let two original pairs cross to give a forbidden height. If either forward cross violates the band, both coordinates strictly increase. This orients conflicts as a strict partial order. Extra safe cross-pairs are allowed, unlike in exact-pair recovery.

**Repair.** Use longest-chain ranks as tags. A longest chain is a matching lower certificate. At integer heights 0…H, cap h≤H, the worst case is H−h+1 tags, sharp. For H=3,h=1, a fixed parity on either arm brings the maximum down to two tags.

**Next test.** Ask whether a real terminal filter can delete a violating cross. If yes, the order can fail; a bounded-distance conflict can contain a pentagon. Ask independently how feasible arms are obtained without assuming the target cap. The positive-ratio version uses cross-multiplication, but a modular wedge fold loses the requisite ordering.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/c9b35069e919bfc5fe13618a8ee6f1cf6547ed61/research/gilbreath_apex_band_tags_longest_conflict_chain.md) · [Actual screens that obstruct naive localization](https://github.com/eliottcassidy2000/math/blob/4115ad72ff4aae1104ee76fa6e088a5ae65b2fd8/research/gilbreath_parity_fixed_nonlocal_last_two_arms_counterexample_20261215.md)
