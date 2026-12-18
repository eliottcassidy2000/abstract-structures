# The Petersen observer needs one more linear read

[Input: the unpaired projective-plane design](https://github.com/eliottcassidy2000/math/blob/4e3838d0ff3a74e8b33a9705de6cf0417dc6f13c/research/project-zeros-unpaired-simplex-design-tetrahedron-projective-plane.md) and its [Petersen observer](https://github.com/eliottcassidy2000/math/blob/3dcb74190f4f0728ee372f23a72d2dfe4dcec354/research/project-zeros-five-flag-petersen-exact-repair-observer.md). Append binary reports to the six repaired flags, or to the five original flags. Every physical report is separately corruptible. Minimum distance three is necessary and sufficient for correcting one wrong report.

| Original reports retained | Extra arbitrary Boolean reports | Extra XOR reports |
|---|---:|---:|
| Six | 2 | 3 |
| Five | 3 | 4 |

For six retained reports, the distance-two graph is Petersen, so extra labels must properly color it. An odd cycle excludes one bit, and the three-coloring below gives two bits. For XOR reports the combined column tags of the six coordinates must all be distinct: every two-element set appears exactly once as the support of a distance-two difference. Distinct three-bit tags suffice.

For five retained reports the distance-one edges are the spokes of Petersen. If only two more reports are appended, the labels at opposite ends of every spoke must be bitwise complements. Label the five spokes in outer-pentagon order. The outer cycle forces distinct tags at distance one and the inner pentagram forces distinct tags at distance two (complementing both labels preserves inequality). Thus the five outer tags must all be distinct, impossible with two bits. Three arbitrary bits suffice by the explicit labels below.

For XOR reports on five retained coordinates, write the omitted coordinate tag as 0. Distances one require all five tags to have weight at least two, since every pair that includes the omitted coordinate appears as a distance-two difference upstairs. The other pairs require all five tags distinct. Only four three-bit tags have weight at least two. In four bits choose any five distinct weight-two tags.

## Replay data

Bits 0,...,4 are a pentagon and bit 5 is the added point. The ordered faces as masks are
`35,11,38,22,44,13,56,26,49,21`.
Equivalently interleave `{5,i,i+1}` and `{i,i+1,i+3}`, with indices modulo five. Use additional labels `0,2,2,1,0,1,2,0,1,0` in two bits for the full bank, and `0,3,1,2,0,5,1,4,2,1` in three bits for the punctured bank. Taking all 45 xor differences checks both distances and that their distance-two supports upstairs are the 15 duads once each. Nonlinear labels here may be any Boolean functions of the original clean row; they are *physical* reports, not recomputed from the corrupted readout.

This is a finite distinction between linear and nonlinear repair. It uses the same keep-the-names principle as the rank-hidden flag associator, but does not assert a Lean verification or general shtuka construction.