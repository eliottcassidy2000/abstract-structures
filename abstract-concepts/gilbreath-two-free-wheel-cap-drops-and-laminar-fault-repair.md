# Two prime-wheel cap drops, and fault budgets for a nested parity bank

Two separate improvements: the first uses actual prime residue restrictions but still needs a finite supplied or witnessed cap; the second keeps the binary reset supplied and protects a finite suffix count.

## Two early cap drops from a witnessed finite gap bound

Write a for positive consecutive half-gaps of odd primes, with a<=C. At the first absolute difference all entries are <=C−1, without a height read. At depth t>=2 an entry can reach C−1 only if its whole row-one ancestry is in {0,C−1}. This is the extreme-shelter implication: if a leaf has value strictly between 0 and C−1, every ancestor containing it is <=C−2, since an absolute difference of numbers in [0,C−1] can equal C−1 only when its inputs are the two extremes. In a cone reaching C−1 at least one row-one leaf is C−1 (otherwise they are all zero). Thus the original gap word has at least one adjacent pair {1,C}. All its other adjacent pairs have difference 0 or C−1, so propagating left and right forces the **entire** original word to lie in {1,C}.

For a squarefree wheel W, use its invertible residues as vertices and allow edges s->s+2 and s->s+2C modulo W only when both ends are invertible. If the graph is acyclic and its longest path is L edges, primes beyond the largest wheel prime cannot support more than L consecutive gaps in {1,C}. If a cone starts as early as 3, remove at most q initial gaps to get above the largest wheel prime, where q counts odd primes <= that largest wheel prime. Hence at depth t>=max(2,L+q), the raw cone of length t+1 cannot reach C−1. This certifies cap C−2 for every cell with no selected height reads. It doesn't require the remaining leaves to stay a fixed distance from both extremes.

Exact finite wheel enumeration by topological sort and longest-path DP:
```
C   W   invertible vertices   longest L   q   depth for cap C−2
77  30        8                   5      2       7
74 210       48                   7      3      10
66  30        8                   3      2       5
57  30        8                   6      2       8
43   6        2                   1      1       2
36  30        8                   3      2       5
```
To replay, initialize each vertex's indegree with the number of allowed incoming labeled edges, process zero-indegree vertices while updating longest path and decrementing out-neighbors' indegrees, and verify every vertex is removed. Parallel edges, if any, are counted in both steps. The inclusion of the small-prime head above avoids treating 3,5,7 as units on their own wheels.

### Exact reductions while leaving schedules unchanged

[Hadamard's shared top-shell bank](https://github.com/eliottcassidy2000/math/blob/db95b567832cf34a0dfd8d33a68fc3009041e340/research/hadamard-gilbreath-shared-nested-shell-height-marks-14366.md) can discard all 324 first-shell observations just by positivity. Thus its original five resets, tails and base now require at most **14,042** additional height observations, rather than 14,366. The wheel also gives a second cap drop, but that next even-cap stage used no height reads. We do not tune the depths here.

In [the variable-cap prime-witness certificate](https://github.com/eliottcassidy2000/math/blob/9c77e7de03a911d4fbbb2e05d23a95b8d8b241bb/research/gilbreath-aligned-variable-height-cap-prime-witness-cover-million.md), remove the first paid odd-cap stage in each of the eight prefixes. If C is odd, that stage drops to C−1, now free at row 1; if C is even, the preceding parity-only stage was free already and the first paid stage drops from C−1 to C−2, now free by the tabulated wheel. Its original target depth always exceeds the tabulated depth. At fixed reset depths the later marks and tails still verify identically. The exact numbers removed, in source order, are 76,76,74,66,56,42,42,35; I reproduced them by sieving, propagating the small early rows (first paid source depths 0,0,12,12,0,0,0,8), and greedily stabbing every length-(K+1) window by its rightmost strict position. All eight first-stage counts total 467. The certificate therefore uses at most **10,489** additional height bits, with the same 119,743 prime witnesses, supplied top parity and exact base of 4,009 half-gaps. This is a deletion from an existing certificate, not an optimized schedule or a uniform gap theorem.

## How much survives one erroneous parity report?

[Hardy's laminar fault rule](https://github.com/eliottcassidy2000/math/blob/649852f5c1320673172b8b394bf1bed927a4fa57/research/hardy-gilbreath-laminar-driver-count-and-report-faults.md) flips the two leftover parities incident to a wrong internal report (one for a root). In the [224-address atom bank](https://github.com/eliottcassidy2000/abstract-structures/blob/94bd9356045b78c9985b4c87f1ec43d5ead90132/abstract-concepts/gilbreath-laminar-parity-atoms-outperform-disjoint-blocks.md), the sharp minimum from a clean readout allowing one hypothetical wrong block report is **34**, and **6,143 of 6,144** eligible endpoints still reach the required 35. The exception is appended ending 21,563. Allow one hypothetical wrong raw gap or one wrong raw ending instead and the respective minima are also 34, with 6,142 eligible successes in each model. These are error radii about the actual clean data, not the worst verifier margin when the received transcript may already be corrupted.

For a guarantee for **every** one-wrong-report transcript, require clean weight >=39: compare the actual clean bank to the bad transcript and then to any compatible corrected bank, for at most two report flips (four atom flips). The exact two-report minimum without a repair is 32, with 6,142 endpoint successes by enumeration. The clean weights below 39 occur only at appended endings 21,563 (36) and 63,611 (37). Insert singleton reports at driver addresses **1026 and 1538**, in the permitted band. The first splits one even atom into two odd atoms at the first witness; the second does that at both witnesses. Hence the new clean minimum is at least 39 and every allowed one-report-error transcript certifies 35 at every eligible endpoint. The singleton supports add four raw offsets: the first adds 2 and 1026; the second uses the subset support of 1538 and adds 514 and 1538 (the other two offsets are shared). Total bank: **228** raw coordinates with 114 computed block reports. The guarantee is for a fault in one computed report; a raw-coordinate fault can affect multiple reports, so no corresponding repaired guarantee is claimed for raw faults.

Replay with the linked 224-address algorithm: precompute each atom's raw support by XORing its two reports' masks; accumulate the signed loss for each fault as +1 for an odd atom toggled and −1 for an even atom toggled. A raw ending toggles the neighboring raw gaps at offsets t and t−1, hence XOR their atom supports. For two report faults XOR the two report-to-atom supports before summing signed losses. In the repaired bank also verify the two stated changes at the two low-weight endpoints; no other count can decrease by inserting a report.

## Archive transfers

* [Marked 3–4–5 rotation versus elliptic 27-orbit](https://github.com/eliottcassidy2000/math/commit/75d913e4de539e4a9b2ef810d1b2d10edf06be98): the operation matters as much as the shared period. Here the wheel tracks the two marked gap increments, not the full prime tape.
* [Polynomial Pollock Laurent rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38): scope the obstruction to its stated chart. Acyclicity excludes the two-extreme alphabet, not arbitrary prime-gap words or general recurrence.
* [Tournament rooted cut distance](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d): error cost must be measured before quotienting. Here one wrong report and one wrong physical ending act on the atoms by different incidence maps.
