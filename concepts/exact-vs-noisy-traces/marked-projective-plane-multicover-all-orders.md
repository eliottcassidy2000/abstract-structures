# The Fano multicover law holds in every finite projective plane

Extend the [seven Fano line tests and marked multicover theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/f114a81807497a9181e137bd7c55fbd489b39f16/concepts/exact-vs-noisy-traces/marked-binary-multicover-and-fano.md) to any finite projective plane of order q≥2. There are v=q²+q+1 points and the same number of lines, q+1 points on each line, q+1 lines through each point, and distinct lines intersect in one point. A test disagrees with the mark exactly on its line. Allow repeated abstract line tests as physically distinct comparisons. The minimum number of tests for demand k=(q+1)n+r, 0≤r≤q, is
```
τ(k)=vn+(q+1)r.
```
Taking n full copies of the lines and r copies of a pencil through any one point attains it. This includes planes not assumed to have field coordinates.

**The incidence obstruction.** The case r=0 follows from double counting. For r>0, suppose a better bank has N=vn+qr+j line tests. The total incidence bound gives j≥1, and an improvement over the proposed construction has j<r. Let e(P)≥0 be excess coverage over k at point P and E the total excess. Double counting gives E=(q+1)j−r. If a(L) is the multiplicity of line L and E_L=sum_(P∈L) e(P), then
```
(q+1)k + E_L = N + q a(L).
```
Every test contributes one incidence to L, with q extra when the test is L itself. Hence E_L≡j−r mod q. As 1≤j<r≤q, this forces E_L≥q+j−r on every line. Summing over lines now requires
```
(q+1)E ≥ v(q+j−r).
```
The left minus right is exactly q(j+qr−v), strictly negative since j<r≤q. Contradiction. This is the general version of the Fano parity defect; the obstruction is the linewise residue, not merely the global incidence capacity.

For s wrong reports under the mark, t under an alternative, and e common flagged erasures, the cited multicover theorem gives adaptive cost s+τ(t+1)+e and fixed cost τ(s+t+e+1). A minimum positive-demand cover can begin with a pencil: use the first residual pencil when r>0, or reorder one full copy when r=0. Thus the same adaptive protocol also attains the sharp clean latencies τ(t+1) on the mark and s+q+1 on a corner, simultaneously. This is an exact restricted-menu certificate, not a statement that geometric lines reconstruct the underlying Gilbreath prime edge.
