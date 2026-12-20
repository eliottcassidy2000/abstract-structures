# Rainbow triangle gate for independent swap counts

**Carrier.** Full permutation state space on named registers, with a fixed color on every unordered pair of registers. A color of a spanning-tree edge depends only on the swapped pair.

**Exact criterion.** The color inventory is a sum of independent categorical draws iff there is no rainbow triangle in the register coloring. A two-color triangle contributes two opposite 3-cycle terms to the color commutator, which cancel. A rainbow triangle contributes one unmatched signed 3-cycle for a selected pair of colors. Laminar hierarchies are only one way to avoid rainbow triangles.

**Why the gate is sharp.** The spanning-tree generating function is a determinant of a sum of positive semidefinite color operators with sum the identity. Linear splitting into categorical factors forces simultaneous diagonalization: a top eigenvalue that is locally a linear form fixes its entire eigenspace under every perturbation. Hence a noncommuting coloring cannot retain a hidden independent-draw explanation.

**Scope.** The commutator test uses the regular symmetric-group representation. Restricted permutation charts, compressed states, or state-dependent colors need separate leakage checks. The counts concern fence repair trees, not prime realization.

[Proof](https://github.com/eliottcassidy2000/math/blob/e5f3726567df3f34ad46ea4ff30ca6bf450e3d05/research/weil-permutation-fence-rainbow-triangle-exact-factorization-gate.md) · [Two-pair law](https://github.com/eliottcassidy2000/math/blob/2c4cbdb713569d48973118e14abd88f7e314682d/research/weil-gilbreath-full-permutation-fence-laminar-edit-law.md).
