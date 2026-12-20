# Identical radial corner tapes do not fix the nearest repair degree

Take [Littlewood's four-to-one tape fibers](https://github.com/eliottcassidy2000/math/blob/7f2d7fb51d78acb649aa3de9b8feade0ddcf67a7/research/littlewood-project11-radial-four-corner-kernel.md) and refine them by the [exact Boolean degree of a nearest repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c823412194e99f609a1d5ce72a92c2c8c9da8d06/research/euclid-project11-radial-majority-degree-threshold-f32.md). Over F₃₂, **98 of the 120 four-corner tapes** have preimages requiring different degrees. This is not explained away by the best unrestricted distance: in **96 tapes** there are two palettes both costing 500 but requiring degrees five and six respectively.

Each tape has one palette costing 510 and three costing 500. The exact cross-tabulation is:

| Degree of the 510 palette | Number of degree-five 500 palettes in its fiber | Tapes |
| ---: | ---: | ---: |
| 5 | 0 | 2 |
| 5 | 1 | 54 |
| 5 | 3 | 22 |
| 6 | 1 | 6 |
| 6 | 2 | 36 |

Replay by grouping masks from the linked degree census under the key min(mask XOR t) for t∈{0,1365,2730,4095}. These four masks implement common addition of each binary two-bit label to each of the six nonbinary slope orbits. Check the 510 palette separately. For example colors (3,2,1,0,0,0) require degree five at cost 510. Its three common shifts give (2,3,0,1,1,1) and (1,0,3,2,2,2), requiring degree six at cost 500, and (0,1,2,3,3,3), requiring degree five at cost 500.

## The discrepancy is localized to three seams

For q=2^m with odd m, identify the quotient by the pinned square with W² for W=K/F₂. A square indexed by (s,t) meets a pinned K-line iff s=0, t=0 or s=t. Except at the zero square, these seams are disjoint and a seam square has exactly two pinned-line points and two nonbinary points. Off the seams, a common shift of the palette translates all four corrected votes by the same label. At the zero square the entire vote is unchanged.

On the quotient, define

    h(s,t)=1+1[s=0]+1[t=0]+1[s=t]  (over F₂).

This is the off-seam indicator, including h(0,0)=0. Each indicator is a product of m−1 binary linear affine forms, so deg h≤m−1. To compare the degree-d majority systems for a shift u, first change the correcting function by u·h. This preserves the pin, Frobenius, and the degree cap whenever d≥m−1. It aligns the constraints at every off-seam orbit. Consequently, for F₃₂ the degree-five versus degree-six discrepancy resides entirely in the changed majority constraints on the three seams, even after the full corner tape and the best edit count are known. This is a concrete seam failure of the [observation/gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md), not an integral descent claim.
