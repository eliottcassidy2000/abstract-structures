# Every finite Collatz common-quotient diagram is sign-blind

**Status:** proved as a finite structural obstruction, not a result on the existence of a nontrivial positive Collatz cycle. This strengthens the [single endpoint quotient law](https://github.com/eliottcassidy2000/abstract-structures/blob/856e86eb0c6ddfd7bbe3dc5c7eefceb8f86a1377/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) to all intermediate pairs at once.

Use `F_s(n)=n/2` at even `n` and `3n+s` at odd `n`, with each arc labeled `m=4n+s` for `s=±1`. Fix any feasible finite parity word and one positive start on either rail, giving labels `m_0,…,m_t`. For every interval `i<j`, compute the positive carry `C_ij` by starting the affine word recurrence afresh on that subword. Then `2^e m_j = 3^o m_i + s C_ij`. In particular `gcd(m_i,m_j)=gcd(m_i,C_ij)`.

Let L be the odd part of the least common multiple of all `C_ij`. On the opposite rail require `m'_0 ≡ −m_0 (mod L)` and the starting dyadic cylinder of the same word. The word is feasible on that rail by reflection on the signed integers, then taking a positive start in the resulting finite dyadic cylinder. The two congruence requirements are compatible by CRT, since the factor 4 in the initial label is invertible modulo L. There are infinitely many positive solutions. The opposite-sign affine updates preserve `m'_i ≡ −m_i (mod L)` at each step because division by 2 is legitimate modulo L. Thus every pairwise gcd agrees **exactly**, not merely at a chosen precision. So do all the multiway gcds on at least two positions and the canonical reduction maps among their common quotient rings.

The three-step odd-even-even example:
- Plus rail: 1→4→2→1, with labels (5,17,9,5).
- Minus rail: 59→176→88→44, with labels (235,703,351,175).

In both lists the endpoint pair has gcd 5 and all other pairs of distinct positions have gcd 1. Even the joint diagram of common quotients cannot tell whether the interval closes. The individual vertex rings (which give away the actual moduli) and the coordinates of the wrap cells are not in that diagram. A sign-sensitive proof from the boards needs to retain more.
