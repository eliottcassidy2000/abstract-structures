# Equal-area square, triangle and hexagon grids have no common nonzero period

The [four-translation classification](https://github.com/kanicoro0/regular-polygon-four-translations/blob/main/README.md) reports an exact finite square-to-hexagon dissection. Its four colors count distinct vectors, not necessarily four connected pieces. What if the finite construction is to repeat while respecting both regular grids? Even **one** common nonzero translation period is impossible, at every relative rotation. In fact this holds for any two of the regular triangular, square, and hexagonal tilings when **individual tile** areas are equal.

## Squared-length obstruction

Let the common individual tile area be A>0. The square has one tile per translation cell; the triangular tiling has two opposite triangle orientations per translation cell; the honeycomb has one hexagon. Therefore the period lattices and their squared lengths, independent of rotations, have the following normalization:

| Tiling | Primitive lattice cell area | Squared period length |
|---|---:|---:|
| Square | A | A(m²+n²) |
| Hexagon | A | (2A/√3)(m²+mn+n²) |
| Triangle | 2A | (4A/√3)(m²+mn+n²) |

The square differs from both by irrationality of √3. For triangle versus hexagon, equality of positive lengths would equate two values of Q(m,n)=m²+mn+n² with ratio 2. Modulo 2, Q vanishes only if both arguments are even. Repeated division by 4 proves that every nonzero Q has even 2-adic valuation. Thus a factor of 2 between the two values is impossible. This is why the two tilings already using the same sixty-degree lattice shape still cannot share a period at equal individual tile area. Changing the scale so each hexagon has twice a triangle's area removes that obstruction: their primitive cell areas then agree and the lattices can coincide.

## Finite-offset consequence for marked grids

Fix one affine orbit of marked sites on each side, for example hexagon centers and centroids of triangles of a fixed orientation. If one translation vector matched two sites, their difference would be a common nonzero lattice period. Thus distinct sites in these two chosen orbits require distinct offsets. For all tile centers of a triangular tiling, there are two such orbits, so a single offset can cover at most two matches when the other tiling has one center orbit. This gives a lower bound of order R² for a marked correspondence on a radius-R patch with positive density of marked matches, at fixed area. It is not a restriction on an unmarked finite polygon dissection or on arbitrary plane rearrangements.

## Closing a solid is a different obstruction

The period calculation takes place in a flat plane. Changing the local valence can still leave a flat metric (as with the square's four-way Mondrian junction). Closing regular pentagons trivalently is different: each vertex has angle defect π/5. The dodecahedral sphere has twenty, and its antipodal Petersen map has ten, giving total defect 2π on the projective plane. More generally uniform regular-face data (p,q) has vertex defect 2πq(1/p+1/q−1/2); the same expression vanishes at the three Euclidean regular tilings. Neither the period obstruction nor this defect alone forces a Moore graph or an arithmetic prime cutoff.

## Archive connections

- [Marked Mondrian torus covers](https://github.com/eliottcassidy2000/math/blob/be150368e0d4028795da5f91d75ca4baca9221b8/research/hardy-mondrian-torus-petersen-riesel-marked-covers.md): two different elliptic period lattices, even when the surfaces are topologically identical. The square-versus-hexagon equal-area test sharpens noncommensurability to absence of even one shared vector. Triangle versus hexagon concerns two individually homothetic lattices but fixes the physical scale.
- [Cubic parity, Petersen closure, and metagraph relabelings](https://github.com/eliottcassidy2000/math/blob/be150368e0d4028795da5f91d75ca4baca9221b8/research/riemann-cubic-parity-petersen-odd-even-metagraph.md): the lattice inclusion rules, literal solid isometries, and planar projection to the triangular/honeycomb grids are three different invariance questions. A common planar step is a fourth, stronger mark under the scale constraint.
- [Dedekind free-adapted-basis cost](https://github.com/eliottcassidy2000/math/blob/be150368e0d4028795da5f91d75ca4baca9221b8/research/cauchy-absolute-shtuka-dedekind-free-repair-exact-class-cost.md): a common repair can retain arithmetic conditions invisible in local real geometry. The parallel here is a valuation test on a positive norm, not an ideal-class argument.
