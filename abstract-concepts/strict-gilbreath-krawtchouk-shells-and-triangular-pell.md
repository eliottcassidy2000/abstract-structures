# Strict Gilbreath chambers and marked Krawtchouk shells

**Objects.** A marked m-tile cube with flip shells indexed by j; an eventual polynomial Gilbreath apex at width m+1; and a fixed set of r tile coordinates.

**Exact map.** Sum the level-r Walsh character of the chosen coordinates over the j-flip shell. This equals the j-th coefficient of (1−z)^r(1+z)^(m−r). The same coefficient weights the j-th site on a strict Gilbreath chamber: choose the alternating-sign comparison row at fold r, before ordinary monotone folds resume. One explicit rational half-line tape realizes every shift simultaneously; finite scaling gives integers.

**Preservation and loss.** A zero shell sum is a literal erased tape coordinate, not a zero of the entire tournament invariant. The correspondence uses the labeled tile chart and marked shell center. The normalized coefficient also appears in [exchangeable rejection](./exchangeable-spare-marks-and-krawtchouk-capacity.md), but that application averages absolute shell imbalances rather than keeping the position of each zero.

**Exact example.** For r=3 on triangular tile counts m=binom(n−1,2), there are exactly two Pell families with three distinct integral zero shells, starting at n=5 and n=13. There are also two actual seven-prime shapes with the same centered weighted measure and three differing hidden offsets. Neither assertion transfers to the prime-2 wall or to a quotient in which the tile chart has been forgotten.

[Proof, construction, and exact prime replay](https://github.com/eliottcassidy2000/math/blob/408682506e326e6cea2884fe11f1fd203d592d46/research/ramanujan-gilbreath-krawtchouk-chambers-and-triangular-pell-shells.md). The [original quadratic chamber](https://github.com/eliottcassidy2000/math/blob/ada20bab94af183edfd63a9ec1a6d3db2847c459/research/littlewood-gilbreath-polynomial-apex-krawtchouk-square-width-aliases.md) is the r=2 case; the [old tournament coordinates](https://github.com/eliottcassidy2000/math/blob/4f039623dce15b7c27a0931d7e8bc72a2dc9d3b7/07-reflections/krawtchouk-coordinates-of-tournament-space.md) supply the marked shell. 
