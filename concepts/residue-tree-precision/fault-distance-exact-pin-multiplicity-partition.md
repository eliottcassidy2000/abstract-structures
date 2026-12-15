# Exact multiplicities count fault-tolerant pin banks

At a dyadic merge, pass an exact capped multiplicity, not a lower-bound state. For equal halves add the two multiplicities. For unequal halves reject pairs below the sum-distance gate and pass their minimum. Within each capped bin preserve the original size polynomial so physical duplicates remain distinct choices.

[Proof and 170 weighted-inventory replays](https://github.com/eliottcassidy2000/math/blob/8a740a58ca92b9b56658bef8c67a25a7f03e2e31/research/chowla_fault_tolerant_pin_bank_partition_function_20261215.md): order 13 with two periods has 4,096 minimum singleton banks at distance three and exactly one at distance four. This is not the pooled-read budget, or a count when physical neighbors are coupled by gap constraints.
