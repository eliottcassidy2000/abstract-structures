# Aspect ratio forgets a sign; a tied product marks its loss

**Carrier.** A labelled equal-area rectangle tiling with distinct widths. Put each width at the log point u_i=log(w_i²/A). Varying the axis stretch places a moving observer at t=log(b/a).

**What survives.** Sorting aspect imbalances is sorting the distances |u_i−t|; the resulting orientation is a transitive tournament. Each pair changes order exactly at its midpoint. The same midpoint can be shared by disjoint pairs but never by two pairs sharing a vertex. Their swaps commute. Diagonal midpoints mark square pieces, not pair swaps. This identifies the collision census with the support and multiplicities of a restricted additive convolution on the log points, equivalently the width exponent vectors at the primes. It is not enough to count widths or infer a board symmetry.

**Exact fixture.** The 24-tile Mondrian has 240 pair midpoints, 24 tile-square levels, and two common levels; 262 total. It has 241 distinct marked ranking tournaments but only one unmarked isomorphism class. No nonidentity geometric tiling symmetry exists. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/478876a2efead37794d952c4e0e9a2dd32197c1c/research/fermat-mondrian-24-affine-ratio-tournament-sweep.md).

**Transfer test.** If a marked tournament comparison claims a scalar physical realization, check that every pair changes once, every simultaneous flip is a matching, and there exist sorted underlying log positions whose midpoint equalities and inequalities realize the prescribed sweep. Pair reachability is weaker than jointly fitting the same positions.

**Small gluing failure:** six labels already admit a complete adjacent-swap reversal that passes every three-label midpoint order, while three of its comparisons cyclically order the same three gap lengths. It therefore has no simultaneous real midpoint model. See the proof's six-label witness.
