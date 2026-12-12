# Three-parameter magnitude obstruction at rank 3m

Use [the exact rank-three magnitude calculation](https://github.com/eliottcassidy2000/abstract-structures/commit/1a160c3e24d233518d2ad06b8a631cb09d381340) as a building block. In rank 3m impose a free rotational symmetry of order m on the Satake multiset. Then the magnitude-only tests through K have exact largest admissible radius
```
(2+sqrt(3))^(1/(m floor(K/m)))       if K≥m,
```
within this symmetric reciprocal-conjugate model. If K<m the trace tests impose no finite bound at all on the formal radius. Local unitarity imposes its separate strict complementary-series cap.

Proof. For each ranked-three parameter β, insert all m solutions α to α^m=β. Then the rank-3m power trace vanishes away from multiples of m and at k=mj it is exactly m times the rank-three power trace at j. Reciprocal-conjugate symmetry lifts through the map α↦α^m, and the exterior radius is the mth root of the rank-three radius. Conversely every size-3m rotationally invariant multiset of nonzero values descends to size three with these exact moment identities, counting multiplicity. Thus the rank-three bound is both necessary and attained on this slice. A common unitary scalar twist can arrange any specified unit-modulus determinant without affecting the magnitude of a trace. For fixed residue q and large K the nonunit absolute values are q^±s with 0<s<1/2. The complementary series and the unitary one-dimensional characters induce to actual spherical generic irreducible unitary local representations by the argument in [the local blind window](https://github.com/eliottcassidy2000/abstract-structures/blob/main/signed-gram-inertia/unitary-blind-window.md).

The gain and limitation are both explicit: the probe only reads the subsequence indexed by multiples of m, so a larger packet can preserve every test while suppressing almost all observation addresses. This is exact on the cyclic slice, not claimed optimal over all rank-3m packets or realized globally.
