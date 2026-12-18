# A phase choice can move the obstruction to another slot

Keep each coherent phase as a box of eligible shared coordinate values. Intersection across separate phase registers distributes over unions of boxes. A minimal projected incompatibility certificate is a hitting set of the lists of incompatible coordinates of all box pairs. In the cap-291 Gilbreath hub at depth six, 199 and 223 are the only incompatible pair. The former has two maximal boxes and the latter one, with singleton conflict lists {3} and {4}. Thus the unique minimum uses two positions even though each fixed-phase box pair fails in just one.

[Proof, depth-four/five counts and exact replay](https://github.com/eliottcassidy2000/math/blob/438af0617338fd58d1c93da163ea340a02c38bb2/research/gilbreath-hub-box-depth456-and-two-slot-obstruction.md). Compare [fixed-phase obstruction rank](gilbreath-hub-marked-large-prime-obstruction-rank.md), which keeps phases fixed and counts prime guards, not shared word positions.
