# Exact cap-three prime defect templates

The [cap-three wheel proof](https://github.com/eliottcassidy2000/math/commit/59139f4b07e78635515f7afa9e98729deb2088f5) gives the sharp depth-four handoff. Before that handoff, the complete list of actual-prime defect words (normalized gaps, all prime sites >5) is below. Every listed defect is height two; no height three survives the first row. This turns the cap-three strip into a finite template detector rather than merely a depth bound.

| Depth | Normalized gap word | Consecutive prime witness |
| --- | --- | --- |
| 1 | 02 | 29,31,37 |
| 1 | 20 | 23,29,31 |
| 1 | 13 | 397,401,409 |
| 1 | 31 | 89,97,101 |
| 2 | 022 | 149,151,157,163 |
| 2 | 220 | 47,53,59,61 |
| 3 | 0222 | 3299,3301,3307,3313,3319 |
| 3 | 2022 | 593,599,601,607,613 |
| 3 | 2202 | 47,53,59,61,67 |
| 3 | 2220 | 251,257,263,269,271 |

For the first row this is just the test for difference two. For depth at least two, cap-two ancestry in row one forces a monochromatic raw parity cone. The odd normalized letters 1 and 3 must alternate under mod 3, so their first row is constant and their second row zero. On the even letters 0 and 2, mod 3 allows at most one 0. Scale their first row by two and the lone 0 is precisely a Lucas impulse: it contributes at depth d only in positions j which are submasks of d. At depth two these are the endpoints, and at depth three all four positions. This accounts for all the words. At depth four and beyond, the mod-5 run bound in the source excludes every remaining impulse.

The defect lists are for interior cap-three cones, not for large-gap inputs or the marked prime-3 apex. They give exact template conditions to splice into a covering that retains the raw cap and compare with the deeper cap-five and cap-six certificates: a layer bounded by three is not enough by itself; the proof needs the **raw consecutive-prime interpretation** of the small entries before the first fold.
