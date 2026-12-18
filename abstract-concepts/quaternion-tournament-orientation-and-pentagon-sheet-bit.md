# Marked directed edges can carry a global sheet bit

[Geometric source and full dodecahedral replay](https://github.com/eliottcassidy2000/math/blob/45e7e5a50073ae5003c5af4e8fbf8bf19929987d/research/luminet-dodecahedral-tournament-selectors-and-pentagon-holonomy.md). Keep three objects separate: the oriented edge set, the edge colors telling which arrows are geometric steps, and the sheet sign. Forgetting the latter two is not a theorem that an uncolored tournament determines topology.

**Universal pattern.** A connected simplicial two-sheeted cover induces a sign on each oriented base edge once one local lift is marked per vertex. Reverse edges have the same sign; signs multiply around paths. Changing local lifts reverses a cut. A triangle has sign +1 when its face lifts, so the signed board modulo all cuts lies in H¹ of the base with F₂ coefficients. A sign test over a triangle is thus an exact test of local flatness, not of global triviality. In a geometric quotient where reaching the other sheet needs displacement at least D, and all marked steps have length at most r, any detecting path has at least ceil(D/r) steps. An attained geodesic with repeated oriented moves gives a sharp witness. The corresponding tensor-network presentation puts an even-parity factor on each triangle and reads the product along a detecting cycle.

## Luminet / 600-cell example

- The 120 quaternion cells give the I* face-step graph. Choose one direction per inverse pair of nearest generators. The 64 choices have rotation orbits 12, 12, 20, 20.
- In the antipodal quotient, a step costs 36°, and the other sheet is 180° away. All marked triangles pass. The exactly 72 shortest detecting cycles all have length five and are directed for every selector.
- The final Poincaré space has the full nonabelian I* deck group; the binary sheet test belongs to the intermediate RP³. Keeping only the abelianized final data would drop it.

## Tournament completion test

On the quaternion vertices, once the six face directions are fixed, there remain 53 inverse-pair choices for nonantipodal edges. The sixty whole-cell antipodal edges are unavoidable missing edges of any fully left-equivariant orientation; the central involution swaps their endpoints. Nevertheless any selected left subgroup of order five can be retained in a full tournament completion: its action on unordered missing edges never exchanges endpoints, so orient the edges one orbit at a time. No subgroup larger than five can survive as a left subgroup of a tournament automorphism group here. An involution is impossible in any tournament, and the odd subgroups of I* inject into A₅, which has no subgroup of order fifteen.

The [five-label tournament pencil](https://github.com/eliottcassidy2000/math/commit/c50bdc4280e191516b3ee589cc3feb633c345923) is also a 64-state model with A₅ symmetry, but it fixes the zero state while this selector system has no global fixed selection. The four orbit types, not the repeated number 64, are the correct comparison.
