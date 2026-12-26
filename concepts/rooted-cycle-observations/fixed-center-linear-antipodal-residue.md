# Fixed center, invariant column, and the antipodal mod-four selector

**Exact theorem.** [Proof](https://github.com/eliottcassidy2000/math/commit/2ef336a84d496e5f1250702fa461a0099599f538).

Normalize the pairs of an odd self-converse tournament by a fixed center c: c beats v_i and w_i beats c. The antipodal bits p_i say v_i beats w_i, while cross-pair blocks are held fixed. Their invariant column (1,1) over F₂ has eigenvalue λ_ij, the XOR of the two observed cross-pair arc types. These λ values form another tournament L on pair names.

A fixed odd directed cycle must contain c, and its first half is a partial-transversal path from a center-outward representative to an antipodally beating representative. The coefficient c_j of the last gate p_j is the parity of all nonempty simple paths of L ending at j. The constant vanishes by reflection and reversal, and the coefficient vector has odd weight by Rédei applied to every nonempty subset. Thus ordinary H=1+2Σc_j p_j mod 4.

**Retained/missed information.** The fixed anti-involution Hamilton count does not use the antipodal arcs on an odd board, so H_a remains fixed for the whole 2^m bank, while H modulo 4 has an exactly balanced split. All antipodal arcs reversed simultaneously toggle ordinary H residue; at least one named single arc suffices. Strong cross-halves and a nonzero cross gate preserve strength for every choice of the bank.

**Historical lenses:** [fixed-point-free odd-cycle fold](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/chan-pak-folded-odd-cycle-xor-packing-and-mod-sixteen.md), [reflected centralizer gate](https://github.com/eliottcassidy2000/each-problem/commit/9076fc778c67a3320f1e4110fbdf04cf3bf7661d), [one-apex classification](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/chanpak_self_converse_core_20261118/encoder/ONE_APEX.md), [Rule 30 signed pair transfer](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/kaczynski_rule30_signed_pair_transfer_exact_mixed_period_drops_20261212.md). The center is a named endpoint gate; the invariant column preserves the reduced transition while forgetting the higher-bit path count.

**Limit:** this is an all-order balanced modular selector for every odd cross-pair chart, not an absolute H encoder or a resolution of Chan–Pak. The next bits need actual cycle overlaps rather than just the one-column parity.
