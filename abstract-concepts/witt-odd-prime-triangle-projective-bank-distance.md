# Odd-prime triangle reports after projective deduplication

[Euler's ordered bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/664ef588335336f77906d8a9f65f56b287761ea8/sources/split-witt-odd-prime-triangle-distance-sharp.md) has distance 3N−5 for N≥19. Here a physical report is one nonzero row up to multiplication by any nonzero scalar; values can be rescaled back on receipt. Over V=F_p^r with p odd and N=|V|, the projectively merged bank has minimum distance
```
(3N−3)/2  for p≥5, N≥19;
(3N−7)/2  for p=3, N≥27.
```
In both ranges equality is precisely a single changed nonzero point up to linear gauge. The ternary formula also holds at N=3,9, by the explicit small replay below.

## Which rows actually coincide?

Use g(0)=0. Discard zero rows (x=0 or y=0). Three distinct nonzero positions with coefficients 1,1,−1 identify the negative role projectively and determine the unordered input pair. To see this, any equality with nonzero scaling preserves the support and must preserve the repeated coefficient's two positions. The only smaller supports are the two-position rows 2e_x−e_(2x) and e_x+e_−x. For p≥5 these are pairwise independent as projective points except for input exchange: a diagonal row could share its support with another diagonal only if 4x=x, and it could share an antipodal support only if 2x=−x. For p=3 both happen. On each antipodal pair {a,−a}, the two diagonals and the one unordered antipodal report are a *single* projective line. In ordered coordinates it has multiplicity four. All remaining reports have multiplicity two in the ordered bank, except that for p≥5 each diagonal has multiplicity one. This is why simply halving the ordered distance is not the right invariant.

## Fault distance

For one changed point a, the ordered weight is 3N−5 and there are two failed diagonal rows, at a and a/2. Hence the unordered weight is (3N−3)/2. At p=3 the unordered weight loses two further counts, because the merge on {a,−a} joins exactly three failed unordered rows. This gives the proposed minima as explicit upper bounds.

For p≥5 a difference at or below the proposed projective distance has ordered weight at most 3N−3. Run Euler's majority argument with ε≤(3N−3)/N²<3/N: after subtracting a linear phase the support has h≤3/(1−6/N)<N/4. If h≥2 the number of exactly-once discrepancy rows is at least 3hN−6h². By concavity its minimum on [2,N/4] is already greater than 3N−3 for N≥19. So h=1.

For p=3 let D be the merged weight and K the number of failing antipodal projective classes. The ordered weight is exactly 2D+2K. Thus D≤(3N−7)/2 implies ordered weight at most 4N−8, since K≤(N−1)/2. Now ε<4/N≤4/27<1/6 ensures the same majority self-correction, with h≤4/(1−8/N)<N/4. The exactly-once bound on [2,N/4] is strictly greater than 4N−8 for N≥27. Again h=1. For the small ternary groups, enumerate phases with values zero at the origin and the coordinate basis, append a row for each nonzero unordered input pair (including the diagonals), normalize the first nonzero row coefficient to 1, and retain distinct rows. This gives respectively 1 and 28 projective rows, distances 1 and 10, and 2 and 16 nonzero equality phases. In both cases the enumeration has only 3^(N−r−1) candidates.

This merges only physically equivalent row functionals, not distinct rows that happen to match on a restricted phase family. Compare [Fano-line identification before fault counting](https://github.com/eliottcassidy2000/abstract-structures/blob/da6b66adf79a1f37bf40a00b73103b34a77f19b2/abstract-concepts/witt-homometric-triangle-fano-noise-frontier.md), the [signed CRT seam](https://github.com/eliottcassidy2000/abstract-structures/blob/bfa3c11a2cc5c567f06193d9ba2f74a8630577c7/abstract-concepts/split-witt-one-coordinate-signed-cycle-descent.md), and the [phase-dependent lattice overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/48c431cb289157f0dd1dac8862b2789df8eb3df7/abstract-concepts/split-witt-six-mark-integral-bases-and-gauge-bit.md): the unit of failure must be defined on the actual quotient. No cross-prime comparison is assumed.
