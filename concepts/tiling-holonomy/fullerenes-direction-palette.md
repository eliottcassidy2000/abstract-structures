# Local tile adjacency is not a global direction palette

On a flat cone surface, a finite palette of nonzero parallel directions must be a union of holonomy orbits. Around a cubic vertex of a regular pentagon–hexagon map, \(a\) incident pentagons rotate transported directions by \(a\pi/15\). Count line directions modulo \(\pi\) and oriented vector directions modulo \(2\pi\), separately.

A connected mixed sphere map has a mixed vertex (\(a=1\) or \(2\)). It also has an odd-\(a\) vertex: otherwise the faces across the edges of every pentagon would have to alternate pentagon and hexagon around an odd cycle. The resulting exact palette sizes are **15 lines, 30 oriented vectors**. At the regular all-pentagon endpoint they drop to **5 and 10**. Five projective directions also survive on the antipodal hemi-dodecahedron, where the skeleton is Petersen; the added orientation-reversing loop acts by a reflection on a minimal palette.

Use this to test whether a planar construction's directions survive closing the surface without a cut or relabeling. This is a path-independent palette obstruction. It is not a count of pieces or translations in an arbitrary dissection. Affine maps can preserve equal areas and incidences while changing angles, so an equal-area Mondrian witness need not respect the same parallel palette.

Related: [square–hexagonal arithmetic transport](https://github.com/eliottcassidy2000/math/commit/cf31f075f5a297f42bcc7b6f021b6f04caefe5e0), [Petersen doubling clock](https://github.com/eliottcassidy2000/math/commit/41aacd20f46b829f22d1095b0b4eccb34c065e7c).
