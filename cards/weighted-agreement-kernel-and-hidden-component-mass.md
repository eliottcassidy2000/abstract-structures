# Weighted agreement kernel and hidden component mass

**Carrier:** a finite family of maps acting on named input slots, with an integer multiplicity per map. The agreement kernel of two maps counts their coincident outputs on a chosen slot orbit.

**Operation:** the quadratic form in the multiplicity vector is the exact sum of squared per-slot output loads. Diagonalize the kernel to bound aggregate agreement. Keep the mass of *each connected component* on the top eigenvalue, not merely total mass. A top mode can be invisible when only the row sum is recorded.

**Preserves:** the aggregate second moment on chosen named slots and the cost of imbalance among components. **Forgets:** which individual slot causes a collision and whether a proposed multiplicity vector comes from an arithmetic or Moore completion.

**Fixture:** on the 36-slot Gewirtz orbit, two 72-vertex components have peak eigenvalue 144; the other eigenvalues are at most 72. The component-constant term involves b₁²+b₂². Replacing it by (b₁+b₂)²/2 silently assumes balanced masses. [Exact replay and Moore rank application](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/research/heraclitus_moore57_weighted_stabilizer_36_orbit_rank199_20261216.md).
