# Two-span comparison charts: record minima and summable reset blocks

Start with the [finite tournament chart](https://github.com/eliottcassidy2000/math/commit/016cac072c182f0bdf3e8907b5650488a0b9dc78) and the [real two-row obstruction](gilbreath-frozen-tournament-real-obstruction.md). Span one supplies the signs of the raw increments; span two tells whether their positive magnitudes increase or drop. This projection has a complete positive-real lift test. It is not the full infinite tournament lift problem.

* Eventual increase: the ordinary signed walk must be bounded below. At a record minimum, Abel summation makes every positive increase in magnitude add to the deficit. If the signed walk is bounded below, make the magnitudes converge with absolutely summable error to a constant. For a bounded lift the walk must be bounded above as well.
* Infinitely many drops: each new increasing block can spend a summably smaller gap budget. There is a bounded convergent lift whatever the span-one signs.
* Frozen first tape height A and first gap G: add the sharp strict test A > G times the maximum signed-walk deficit before the first drop. Deeper signs can be left unprescribed and made tie-free by small successive rational perturbations.

**Transfer rule:** read the sign walk at its records, not just its frequency of up arrows. A single long monotone magnitude stretch carries the signed-walk deficit; gap drops allow rescaling, not a proof of eventual cancellation on an observed prime tape. Usable over rational inputs, but not over positive integers: alternating raw signs with strictly increasing magnitudes have positive rational lifts and no global integer lift.

[Proof and frozen-anchor refinement](https://github.com/eliottcassidy2000/math/blob/304adefa0759b7cb36934af4efcdafb8febfb1b1/research/gilbreath-two-span-positive-real-lift-classification.md).
