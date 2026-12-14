# Repair a typed query bank by covering named nearest pairs

**Carrier.** A code from several local banks, glued by a shared residue class. The distance between two global words is the sum of their local distances.

**Mark.** Retain both local label pairs, not just the total Hamming distance. A same-class pair that differs only in one register is invisible to any new question in the other. Cross-class pairs can usually be repaired on either side.

**Move.** To raise minimum distance from d to d+1 while keeping the existing bank, cover all named pairs at distance d by extra slots. A slot covers a pair exactly when it gives different bits. Constraints confined to distinct registers give additive lower bounds; afterwards still check every mixed pair.

**Read.** In the original Fermat phase bank, the forced small- and large-prime covers have sizes 122 and 64, so the minimum repair needs at least three plus two extra slots. A five-slot extension meets both local requirements and all 105 mixed requirements. In the enlarged bank every slot appears in at least one distance-four witness, ruling out even a single deletion from that extension.

**Defect and scope.** The covering reduction assumes no pair is closer than d and all existing questions stay. A whole-bank redesign, repeated queries, or a stronger target distance is a different optimization. The same repaired distance-four bank handles three erasures or one wrong reply plus one erasure.

**Source.** [Exact mixed-fault extension](https://github.com/eliottcassidy2000/math/blob/79d23696cdf18401ad3e25731c4e58d75b426bba/research/fermat_phase_five_slot_minimum_repair_for_mixed_faults_20261214.md); [typed factorization of lie candidates](https://github.com/eliottcassidy2000/math/blob/294f8a399d9fd25a4ad7f4dff8a51a1cf/research/fermat_phase_factorized_lie_ledger_and_pair_pruning.md).
