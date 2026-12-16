# The exact reflected Gilbreath lineage has optimal uniform height fourteen

For the *exact* terminal row (0,0,1,0,0), there is an infinite flag-free reverse lift of its reflected (left) lineage with height at most **14**. This is optimal for a single cap holding at every depth: the [eight-column relaxed search](https://github.com/eliottcassidy2000/math/blob/30765586ef510f103db7f068d2d5f9883e25c294/research/gilbreath-isolated-flag-even-padding-linear-growth.md) excludes cap 13 by reverse depth 26, and an independent implementation of that relaxation agrees. This improves the [height-16 reflected lift](https://github.com/eliottcassidy2000/math/blob/842b7f1b2beedfd77dcf7e75630b2729a0089cef/research/weil-gilbreath-reflected-flag-bounded-sixteen-lift.md) and preserves the stronger, exactly zero terminal padding, not just the same terminal flag or terminal parity. This is a local synthetic result, not a claim about prime gaps.

## Exact boundary schedule

Each backward row at depth d has length d+5. Below are its first seven entries, or the whole row if shorter. After row 16 repeat the eight rows 9–16 indefinitely. Use ordinary, left-to-right coordinates.
```
 0  0 0 1 0 0
 1  1 1 1 2 2 2
 2  1 2 3 4 2 4 2
 3  2 3 1 4 8 6 2
 4  2 0 3 4 0 8 2
 5  1 3 3 6 10 10 2
 6  1 2 5 8 2 12 2
 7  2 3 1 6 14 12 0
 8  0 2 5 6 0 14 2
 9  1 1 3 8 14 14 0
10  3 4 5 8 0 14 0
11  2 5 1 6 14 14 0
12  2 0 5 6 0 14 0
13  1 3 3 8 14 14 0
14  1 2 5 8 0 14 0
15  2 3 1 6 14 14 0
16  0 2 5 6 0 14 0
```
Let a_j(d) denote the entry in column j (zero-based). For j>=7, complete each row by
`a_j(d)=a_(j−1)(d) XOR a_(j−1)(d−1)`,
through j=d+4. All these additions use only entries 0 or 2, so their bitwise XOR equals their absolute difference. This applies starting with column 6, whose values are indeed 0 or 2 whenever it exists. Whenever column j>=7 exists at time d, column j−1 exists at time d−1.

To verify, test the three initial rows and the displayed prefix, plus one wrap from row 16 to row 9. On the first seven columns with defined comparisons, the differences are the entries in the preceding row. An odd difference never points down. For the rest, `|a_(j+1)(d)−a_j(d)|=a_j(d−1)` follows from the XOR recurrence. All these differences are even. The first three parities cycle 001,111,101,011, and the padding is even. This is precisely the reflected parity lineage from the exact central unit. A direct replay checks 127,250 comparisons through depth 500, including signs, terminal row, and parity. The maximum attained is 14.

## Sparseness and sharpness

Column 6 divided by two emits just six ones, at depths 2,3,4,5,6,8. Column 6+s at depth d is the binomial convolution of this short input with the length-s Pascal row modulo 2. A nonzero term requires s>=d−8. Since the actual right boundary has s<=d−2, only the last seven columns can carry a tail signal once d>=9 (the first seven are kept separately). More explicitly, write s=d−u with u in [2,8]; each term is binom(d−u,t0−u) mod 2, hence depends only on d mod 8. Checking the eight phases and the initial rows gives **at most nine nonzero even padding sites per row**, uniformly in depth. The two tails therefore leave a widening band of literal zeros between them.

The lower bound at cap 13 can be verified by a finite exact relaxation. Keep the first eight entries in original order. To get a new truncated row, append one extra provisional entry before truncating, enforcing one more equation at the right boundary; equivalently take a prefix of a backwards lift of the retained word. Discard a state if every allowed choice of first entry and every E/O sign branch gives a value outside [0,13] or an odd downward edge. All genuine rows project into this finite search, since no constraint on the unknown padding beyond the retained prefix is used. The independent replay also reaches zero at row 26 without the provisional rightmost equation, an even looser relaxation; the reachable prefix counts on rows 21–26 are 18,2,4,3,2,0. Since the construction is valid at every depth, 14 is exact. This argument does not assert that 14 is necessary at every smaller depth.

The unbounded lower bound on the *right* branch remains exact in its own orientation, and the sharper [right-hand solution](https://github.com/eliottcassidy2000/math/blob/66a1453cdb3ea21269eba9af847fa4062c70325f/research/ramanujan_gilbreath_right_flag_even_padding_linear_height.md) is compatible with this reflected bounded branch. So the narrow parity crop cannot furnish a height-growth proof in both directions. The remaining question is whether an actual prime configuration forces the right branch or violates the finite even connections of the left branch. An unanchored synthetic cap cannot decide this.

## Three other archive tests

- [Four-branch Moore observer](https://github.com/eliottcassidy2000/math/blob/6b095eec591b2c751c786e2664c1f5c84379193f/research/moore57-four-branch-girth-six-3042-observer.md): a projected short loop can be ruled out without deciding the whole host. Here the retained prefix excludes cap 13, but an explicit period-eight lift proves cap 14 really survives; recurrent states in a three-cell projection alone would not suffice.
- [Corrected Bernoulli–Hurwitz boundary](https://github.com/eliottcassidy2000/math/blob/6b095eec591b2c751c786e2664c1f5c84379193f/07-reflections/bernoulli-hurwitz.md): one exact arithmetic survivor is not evidence for a larger analogy. The reflected parity and exact terminal row need separate checks, just as a denominator identity does not establish a quaternion or pole claim.
- [Real tropical chart](https://github.com/eliottcassidy2000/math/blob/6b095eec591b2c751c786e2664c1f5c84379193f/04-computation/tropical_real_and_core.py): retain the defining sign/valuation before selecting the dominant piece. Here absolute differences alone are insufficient; checking the sign of each odd edge is what prevents a numerical period from accidentally inserting another flag.
