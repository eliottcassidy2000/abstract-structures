# Brier sign locks and translation cosets

**Carrier and marks.** A finite wheel, a guard with a prime label and a period, two sign lanes, and one independently flippable CRT sign per guard. Remember all phase incidences, not only the number covered. Swapping every sign reverses lanes. Erasure robustness is a quotient that forgets this reversal.

**Exact witness.** In the 19-guard period-240 family, valid sign choices are constant on three blocks of sizes 14, 3, 2. In the 18-guard mobile-61681 family, the sizes become 13, 2, 3: the moved guard 61681 locks to the old order-120 guard 4562284561. All four optimal mobile templates have eight valid lifts. In both families the blocks are independent. Each of the 32 mobile lifts has exactly 28 jointly protected phases and worst loss 108, but four masks occur.

**Sharp readout.** A clean parity comparison basis has one less query than each block's size, so 16 or 15 queries respectively. A fixed one-error parity bank needs 21 or 20 by the sphere bound and a shortened binary Hamming code. This is the budget for signs, not for directly reading the derived protection masks.

**Translation.** In the 19-guard family two block reversals permute the known templates. The third creates a disjoint translate family, detected at 7 where the order-three powers of 2 do not contain −1. The auxiliary exclusion at 127 applies to both families without change, giving 117,120 reduced guarded progressions, not a new guard.

**Sources.** [Sign-lock replay](https://github.com/eliottcassidy2000/math/blob/a8c74bd5332b27e514cc323891eba5d7d6533987/research/weil-brier240-sign-lock-and-sharp-noisy-parity-reads.md); [translation and erasure analysis](https://github.com/eliottcassidy2000/math/blob/842f60fc5b87aa1c70bc53f4765ba7288436be7c/research/weil-brier240-sign-lift-doubles-guarded-family.md); [mobile-guard seed](https://github.com/eliottcassidy2000/math/blob/2132d6c87268197fc92961df5ad21bfcab64834f/research/lagrange-brier240-mobile-order40-eighteen-guard-optimum.md). The mobile classifier uses the first replay with the two long rows removed and the row [61681,40,18,38] added. All four lists give 44 irredundant clauses and 23 recursion nodes.

**Next test.** Ask when a marked reconstruction theorem produces independent equality blocks rather than a nonaffine set of admissible lifts. Counting overlaps alone is not enough; preserve the signed ownership clauses.
