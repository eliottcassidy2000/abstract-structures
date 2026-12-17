# Prime-support segregation in affine gluing

**Carrier and mark.** Two banks of positive rational dimensions, normalized in the same host. Retain the exact height/width normalization and the set of primes present in reduced numerators or denominators. Equal area makes equality of a width with a height just as destructive as equality of two widths.

**Move.** To prove two scaled banks are disjoint, find a prime absent from both original banks but present in the ratio of their scaling factors. Valuation puts the two images in disjoint levels. This is an exact sufficient condition, not necessary. It does not remove collisions inside a bank, or check added strips.

**Witness.** [Perpendicular Mondrian doubling](https://github.com/eliottcassidy2000/math/blob/5dda6a525d947af355102022ae1505039b0d7bc0/research/mondrian-perpendicular-doubling-2000-balanced-levels.md) puts two oppositely oriented copies in one rectangle and joins a perpendicular equal-area strip. The full dimension bank splits into factors (2N/(2N+1)) and (1/2) of the old bank plus two strip dimensions. A new prime at (2N+1) separates the two scaled banks. The strip dimensions are handled by inequalities, not the valuation test. The checked support claim is finite through level 2,000; 49 and 99 need direct tests.

**Other readings.** [Affine torsion gluing](../concepts/affine-line-torsion-gluing/README.md) distinguishes compatibility of views from common arithmetic gluing. The dimension example uses the opposite strategy: one local prime read certifies *incompatibility*, and the operation succeeds because the two banks are required to be disjoint. Repeated counts or the same modulus are not a substitute for checking the equality predicate.
