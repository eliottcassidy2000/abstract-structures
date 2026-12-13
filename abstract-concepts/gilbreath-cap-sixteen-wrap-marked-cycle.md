# Cap-16 Gilbreath: the wrap-marked eight-cycle

Build on the [cap-12 wheel/maximum/Lucas separation](gilbreath-cap-twelve-sharp-wheel-height-four.md).
For raw gaps at most 16, the normalized cap 7 is gone at row 2.
Row one cannot contain 6, so a row-two {0,6} strip with height 6
forces row one into {1,7}. This turns the top normalized tape into
a walk on the eight-cycle. The distinguished wrap edge is the only
step reported as 7 in row one. Differencing and then retaining
only the maximum is equivalent to following the binary history of its
wraps.

Carry the running wheel residue as well as the path state; the
phase test is an exact finite graph. Moduli through 19 force loss of
height 6 by row 34. A depth-33 word of span 406 and its reversal pass
all prime residue filters. This does not remove the lower heights.
The graph depicts the compatible height trajectory, not an equivalence
between odd cycles or tournaments and arbitrary prime data.

[Proof, exact counts and witness](https://github.com/eliottcassidy2000/math/commit/2fd70faf18df3091f245bcad6e4fb3439d6162d5).
