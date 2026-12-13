# Gilbreath bounded-gap binary cutoffs and witness edits

**Start from the whole conclusion, not an intermediate height drop.** This table refers to ordinary rather than half gaps. The array is binary when every normalized apex is 0 or 1; positive rows are unchanged if one starts with unshifted half-gaps.

| Ordinary gap cap | Verified binary entry | Remaining distinction |
|---|---:|---|
| 8 | [4](https://github.com/eliottcassidy2000/math/commit/0e1f0539b07acc552c0b5707ba146a677ccb0ee5), above 5 | Sharp on a finite actual-prime example |
| 10 | [46](https://github.com/eliottcassidy2000/math/blob/965dadd5d9d6a0c42c7040b28b893b3055530209/research/gilbreath_gap_cap10_binary_entry_period32_20261213.md), above 19 | Sharp against every wheel; sharpness on actual consecutive primes conditional |
| 12 | [68](https://github.com/eliottcassidy2000/math/blob/313252f6e6cad605e7ac7b0ac57d9eeeaaec79d0/05-knowledge/results/nemenyi_gilbreath_gap12_sharp_binary_depth68_20261212.md) | Sharp against every wheel; sharpness on actual consecutive primes conditional. [Independent replay](https://github.com/eliottcassidy2000/math/commit/4b450d756d04e157ccdd85cde98afd227f72b594) |
| 14 | [216](https://github.com/eliottcassidy2000/math/blob/778e584cfa871f3ab4290e52be9552ac27be1f64/research/gilbreath_gap14_binary_cutoff_216_dyadic_pair_replay_20261213.md) | Not known sharp. Improves [217](https://github.com/eliottcassidy2000/math/blob/20edafeea6ecc84501cebaad2ae5c4f9bcbeb7ce/05-knowledge/results/nemenyi_gilbreath_gap14_binary_by_dyadic_pair_20261212.md); depth-83 cap two is not the binary result. |
| 16 | No verified binary cutoff in this archive pass | [Depth 315 leaves height 3](https://github.com/eliottcassidy2000/math/commit/b36c2471306aa5de47377a462e35f66a2e9936a0c); a bound on the length of capped blocks is not a nonvacuous binary-entry theorem |

**New experiment:** [edits of Nemenyi's named span-536 cap-12 witness](https://github.com/eliottcassidy2000/math/blob/a7bfe69b5d01bbb1461c038b6db110939a691fa5/research/gilbreath_gap12_sharp_witness_insertion_and_deletion_20261213.md). Its depth-67 apex of 2 disappears in every contained window after any admissible insertion; a single mod-41 veto describes all joint insertion constraints on the candidate menu. An interior cap-preserving deletion is different: the last possible height-two subwindow drops to depth 61, attained by removing offset 42. This uses the depth-51 cap and the complete parity of the remaining cone support, not only the selected apex taps. It is not a classification of all sharp words.

**Next use:** sharpen 216, prove nonvacuous binary entry for cap 16, or leverage these mechanisms at the scale and positions of the [deterministic inverse theorem](https://arxiv.org/html/2607.08712v1#S1.SS4). None of these fixed caps solves unrestricted Gilbreath.
