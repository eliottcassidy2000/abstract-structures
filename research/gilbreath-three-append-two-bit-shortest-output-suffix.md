# A shortest suffix forces two hidden carry bits at three appends

For the [three-append inverse strip](https://github.com/eliottcassidy2000/abstract-structures/blob/50856e8bacc9910801f43172136d2a2e07ef15d1/research/gilbreath-inverse-strip-uniform-live-width.md), write the seam as (a,b,z), with two hidden carries and the visible final-edge height. Reading an old-edge height x updates it to
```
(|a−x|, |b−a|, |z−b|).
```
There are four same-parity seams with the same visible prefix, all reproducible from one start, such that **one common three-gate suffix distinguishes all four**. Three is the minimum length for a common suffix that distinguishes four states on this shared-lookahead family.

Starting from (0,0,1), feed the respective prefixes (2,6), (2,2), (0,2), (0,0). In each case the visible height is 1 at times 0,1,2; the hidden pair has even-even parity. The seam states at the cut, and their exact outputs under the common suffix (7,1,1), are:
```
cut seam    after 7   after 7,1   after 7,1,1
(4,2,1)     (3,2,1)  (2,1,1)     (1,1,0)
(0,2,1)     (7,2,1)  (6,5,1)     (5,1,4)
(2,0,1)     (5,2,1)  (4,3,1)     (3,1,2)
(0,0,1)     (7,0,1)  (6,7,1)     (5,1,6)
```
The outputs remain identical for two steps of this particular suffix, then take all four distinct values. In a readout fixed to final visible output m∈{0,2,4,6}, the suffix is accepted from precisely the corresponding one of these four seams. Thus even when only consistency against a specified output is tested, they have four distinct future acceptance sets.

For minimality for a **common distinguishing suffix**, the first two future visible outputs, for any x,y, are |z−b| and ||z−b|−|b−a||. They are independent of the chosen gate values. Across states allowed at a cut by a given two-step final lookahead, these two outputs are already fixed, so no shorter suffix distinguishes those states. More specifically, for the four exhibited states the outputs of every length-two trial agree. A generic unconstrained visible prefix with no shared lookahead does not by itself imply this lower bound; the four states here share the same two forced future outputs. The memory requirement is two bits on this family only, not a sharp count for every three-append strip. The construction is an integer carry example, not a consecutive-prime realization.
