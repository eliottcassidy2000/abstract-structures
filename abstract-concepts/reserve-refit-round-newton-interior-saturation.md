# Reserve, refit, round: exact Newton saturation

[General theorem and primitive replay](https://github.com/eliottcassidy2000/math/blob/99f2a300886d17db1ae9ab1718197cdca803438f/research/contracted-newton-zonotope-exact-distinct-subset-saturation.md) · [Uneven moment lattice](projected-newton-lattice-for-unequal-moment-precision.md).

Given fixed degree and b possible slots, the exact distinct-subset moment set contains every integer point in the fractional binomial-moment zonotope contracted by 1−C log(b)/b about its center, uniformly after omitting a sufficiently small degree-dependent fraction of slot positions.

**Move:** reserve O(log b) translates and scales of Bézout-primitive switches before fitting. Correct the fractional loss from the reservation using the stable normalized monomial Gram matrix, then round along prefixes and repair the O(b^k) grade-k errors in radix 2^k. The correction never asks a slot to be in two states.

**Boundary:** this is a shrinking guaranteed interior, not equality with the whole zonotope or a numerical bound on first nonic width. If the arithmetic cannot realize the independent slot switches, the saturation theorem does not supply a prime tape or a global comparison object.