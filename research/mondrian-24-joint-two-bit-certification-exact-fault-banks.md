# Joint two-bit reads restore fault tolerance in the 24-piece certificate

Use the [24-piece contact-graph second-digit model](https://github.com/eliottcassidy2000/abstract-structures/blob/c9cc16e6807864163a82c0e2e62f1dbca4569de6/research/mondrian-24-second-bit-lifts-and-exact-clean-banks.md). The labeled contact structure, boundary coordinates, and normalized area equations are the same. Here one tile reports both normalized side lengths **modulo 4**, i.e. both low bits of both side lengths. One fault means an arbitrary replacement of that entire tile report, not one changed bit. The task is to certify the **published target** against all rival model states, not to distinguish every pair of possible rivals. We separate the published parity placement from the published full mod-4 lift.

| Target | Clean | One erasure | One wrong report | Minimum distance on all 24 tiles |
|---|---:|---:|---:|---:|
| Published parity | 3 (26 banks) | 5 (2 banks) | 8 (2 banks) | 4 |
| Published lift mod 4 | 9 (3,072 banks) | 12 (10 banks) | 19 (11 banks) | 3 |

The previous first-bit-only parity budgets were 3/5/9. Thus the second bit saves one tile in the one-wrong case but none in the first two budgets. Second-bit-only full lift certification needed 11 clean reads and was impossible under even one fault. Joint reading needs 9 clean reads and restores one-wrong certification. Compared to the newer mod-512 filter, this is a less restrictive prior, with a different question: what does observing a tile buy at precision four?

## Exact replay

In the cited second-bit replay, keep the same axis lift lists and contact equations. Replace the line computing the joint discrepancy mask by:
```js
const z=M|N|(w^mask([11,12,14,18]))|(h^mask([1,2,3,20,23,24]));
```
Here M,N are the two second-digit discrepancy masks and w,h are the odd-support masks for the rival. Thus a tile differs iff one or more of its four bits differ. On each target, extract the inclusion-minimal nonzero disagreement sets exactly as before. There are 141 minimal sets for full lift certification and 43 for parity certification, from 73,348 and 44,766 distinct nonzero masks respectively. Hit each minimal set at least 1, 2 or 3 times for a clean bank, one flagged erasure or one wrong report. Starting from the empty bank and branching on each deficient set is exhaustive, because any acceptable bank must add a member of that set. At the first successful size, deduplicate by tile mask. The minimum distance values are the first nonempty bins of the exhaustive discrepancy mask list.

Example parity banks in the same order: {1,2,12}; {1,2,12,15,18}; {1,2,3,12,13,15,18,23}. Example full mod-four banks: {3,4,6,8,9,11,15,16,17}; {1,3,5,6,8,9,12,14,15,16,21,22}; {1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,21,24}.

The two counts still run over 9,109,504 and 9,043,968 model lifts respectively (the full count includes the published target once). These are local congruence lifts, not necessarily realizable as integer perfect partitions. Archive routes: the [first-bit contact sieve](https://github.com/eliottcassidy2000/abstract-structures/blob/53d0383b7f57aa1821f61af196c9949e9852c7c6/research/mondrian-24-two-axis-parity-sieve-and-sharp-reads.md), [shared-amplitude shell read repair](https://github.com/eliottcassidy2000/math/blob/b30f7dcbefb43de994a0430486882fd55abdb92e/research/krawtchouk-six-fixed-complement-pair-one-error-shell-reads.md), and [the first dyadic product obstruction](https://github.com/eliottcassidy2000/math/blob/a476baca43f1818e106ae50a7506946ad6cd4d89/research/mondrian-24-first-dyadic-parity-obstruction-mod512.md).
