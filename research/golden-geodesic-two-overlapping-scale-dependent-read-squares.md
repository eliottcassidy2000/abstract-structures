# A symmetric 2-by-3 face square can commute, but two successive squares cannot

This extends [the uniform-mask obstruction and retained-ray construction](https://github.com/eliottcassidy2000/math/blob/f7ea9c0400489ce360c47d4afac7f6d2b46f4f1d/research/golden-geodesic-symmetric-cycle-reverse-and-tournament-triple-defect.md). Work over F₂ with face potentials modulo the global constant. The reverse mask is an odd XOR of child faces, the same on each parent at a given scale and factor, and invariant under all parent corner permutations. Allow a different mask at every scale.

Label a child barycentric affine map by x↦(a+s x)/k with s=±1 and factor k. Inside a parent, factor two has odd masks center (−111) and corners (+100). Factor three has odd masks C=+200, E=+110, I=−211 and their union; each code stands for the orbit of distinct permutations. Composing outer (a,s) with inner (b,t) at inner factor k gives (ka+sb,st). Sorting all output triples yields this complete table (union columns apply XOR; the component sets in each row are disjoint):

| Outer then inner | C | E | I | C+E+I |
| --- | --- | --- | --- | --- |
| factor two center, then factor three | −133 | −223 | +122 | all preceding |
| factor two corners, then factor three | +005,+023 | +014,+113 | −115,−124 | all preceding |
| factor three then factor two center | −115 | −133 | +113 | all preceding |
| factor three then factor two corners | +005,+014 | +023,+122 | −124,−223 | all preceding |

Read the column as the three-mask on either route. There is precisely one common output of the two routes: −133. Both two-masks are central. The factor-three reader based at 2f has to be C and the one based at f has to be E. Repeating the same square from 2f now requires the factor-three reader based at 2f to be E. Contradiction on frequencies f,2f,3f,4f,6f,12f. Of 64 single-square comparisons, the sizes of the symmetric differences are 0 (once), 6 (17), 12 (25), 18 (9), 24 (10), and 30 (2), by weighting each signed sorted triple by its orbit size.

## Exact correction budget on a noncommuting square

If there are F old faces in the base (take antipodal face orbits if working on the cover), the discrepancy map to coarse potentials modulo the constant is surjective and has rank F−1. In fact it is one nonempty parity per old face on disjoint sets of fine face positions; toggling one mismatched triangle over each of F−1 selected faces gives a right inverse after pinning the remaining coarse output to zero. Even if the first route's entire output is already known, F−1 additional independent bits are necessary and sufficient: on each face its two composite masks are distinct nonzero binary vectors, hence independent functionals. Their two-bit output can be set independently on each face, and quotienting by constants in the two outputs still gives the full product image. The rank is the number of needed extra bits, not the local support cost; the table gives the latter. Marking the route or retaining ancestors solves a different problem than finding one universal symmetric mask.

The [fivefold ordered-floor construction](https://github.com/eliottcassidy2000/math/blob/30023a43ca70e842f18b01613d0ff85711c9a200/research/golden-geodesic-fivefold-integral-floor-reverse-all-factors.md) is outside the stated symmetry restrictions. So are marked, nonlocal, or nonlinear maps. The obstruction is to a specific pair of overlapping route comparisons, not to the existence of fully symmetric reverse maps at individual factors.
