# A common splitting prime charges two switches per period for any palette

The [two-level result](gilbreath-splitting-prime-two-level-optimal-repair.md) and [common-prime selection](gilbreath-common-splitting-prime-edit-budget.md) extend to any fixed palette at one common splitting prime. The number of colors does not change the sharp tariff, as long as each color is forbidden somewhere.

Take a quadratic F over F_p of nonzero quadratic coefficient, p odd, and r>=2 distinct offsets. Suppose every F+offset has at least one root. At each time choose an offset whose polynomial is nonzero there. The exact minimum for a periodic schedule is two switches per period. On a finite tape of L block sums it is 2L/p+O(1), with a constant independent of r and p, including when a starting color is prescribed and legal.

Complete the square at the common integral residue center m. Every forbidden level has one root in each of the closed half-periods, viewed as the forward sequence of integer representatives
```
[m, m+(p−1)/2],   [m+(p+1)/2,m+p].
```
A singleton only occurs at the center; it is read at m in one half and m+p in the other. Each half contains all forbidden colors, so its endpoints cannot be linked by a constant schedule throughout that half. The two sets of transitions are disjoint, also across adjacent periods. This gives the lower bound both on the circle and on all full half-periods inside a finite tape.

For the upper bound keep only two chosen offsets from the palette. Their centered root sets do not interleave; their forbidden-color demands have exactly two alternations around the circle. The corresponding two-level schedule extends to all periods. A prescribed legal first color not necessarily in this pair can be used at the starting endpoint, at a cost of at most one additional switch. The lower and upper estimates differ only by a bounded end effect. If some color has no root, the conclusion changes: keeping that color after at most one initial switch has zero asymptotic tariff.

Consequently the common-splitting-prime proof can use s>=2K/p−O(1) for every fixed palette with at least two colors, not just the two-color case (provided residues of offsets are distinct at that prime). This is a one-prime endpoint obstruction. Avoiding all other primes and obtaining actual prime patterns require separate information.
