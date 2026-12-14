# Every attainable residue has one interval, for any extension degree

The [exact two-prime formula](https://github.com/eliottcassidy2000/math/blob/3514328ebeaed162d71a8c88b084209bda096afd/research/projective_frobenius_exact_max_gap_and_two_prime_support_all_fields_20261214.md) extends to every D and every base q. Let R=rad(D). With no free singleton sites, the capacity in each residue mod R is either empty or one arithmetic interval with step R. Its endpoints can be computed without enumerating bank sizes, by a bounded minimum-cost residue calculation. No semigroup assumption is needed.

Group the nonunit lengths by their radical s>1, s|R. Let C_s be the total number of sites in that group divided by s. Within its own group, the attainable sizes are exactly s times [0,C_s]. Indeed the cycles of length s give unit coins after scaling. Process the longer lengths in increasing order, removing a repeated prime from d to find an earlier e of the same radical. For composite s the mass e A_e≥e² from the cited divisor-stock bound (e≥6) pays for d≤e², so the interval absorbs it. A prime s is just the prime-power interval case. This gives independent reservoirs of lengths s, including the full-radical length R.

For each proper reservoir choose the remainder i_s of its used amount modulo R/s, so 0≤i_s≤min(C_s,R/s−1). The contribution of that choice is

    m_0 = sum_s s i_s,
    m_0 + R·[0, C_R + sum_s floor((C_s−i_s)/(R/s))].

This is an interval in a single residue because the quotient choices from all reservoirs fill an interval under addition. All proper residues combined give m_0 between zero and (2^r−2)R, where r is the number of distinct primes. Thus for the same final residue the lower endpoints differ by at most (2^r−2) steps. The full-radical reservoir has C_R≥A_R≥2^r−2, so these intervals overlap. To check the inequality, r=1 is trivial; r=2 has R≥6; and the bound R A_R≥2^R−2·2^floor(R/2)≥R² for R≥6 suffices in all cases because R≥2^r. All intervals in the same residue therefore merge without a hole.

For the endpoint algorithm, build a table indexed by residue mod R, initialized only at residue zero with cost 0. For each proper reservoir s, try every allowed i_s, shift the residue by s i_s, and add s i_s to the cost; keep the least cost in each residue. This determines the lower endpoint L_u and emptiness. If M=q^D−q denotes the nonunit mass, complementation gives the upper endpoint M−L_{(M−u) mod R}. Free singleton sites may be handled by testing at most h+1 such shifted input sizes k−t. In particular large gaps in small fields are missing residues or endpoint cutoffs, never holes inside one fixed mod-R progression. The table takes at most O(2^r R²) elementary transitions, independent of the exponentially larger mass M (bit lengths still grow with D).

A useful comparison with [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/37b38214ca1bac6848bee1f466b3f479ac6547c9/concepts/residue-tree-precision/README.md): the residue address and the carry interval can be stored separately. The full-radical stock is what makes the minimum and maximum sufficient, even with arbitrarily many prime axes.
