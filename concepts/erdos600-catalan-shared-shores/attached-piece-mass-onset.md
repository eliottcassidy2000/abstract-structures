# Exact mass onset for the one-edge repair

The [fixed-mass lift gap](https://github.com/eliottcassidy2000/math/commit/345bec8f85b61462b6af328afb936ff110155b2a) uses K_(r,r+1) attached by one bridge to a clique of size r+2, with r≥2. Keep its normalized common box [B,B+q], B divisible by odd prime q, and let the total excess be M≡s mod q with 1≤s<q. Then **exactly one loose edge is possible if and only if**
```
 M ∈ {rq+s, (r+1)q+s, ..., (2r+2)q+s}.
```
In particular residue feasibility appears immediately, but its first integral lift is delayed by r whole q-units. The statement concerns the chart box and assumes the deep-chamber criterion applies.

There is exactly one bridge, since the clique and complete bipartite piece have no internal bridges. Deleting any other single candidate loose edge leaves a connected nonbipartite graph: even after losing one clique edge a triangle persists in a clique of size at least four. Tightness on this connected nonbipartite remainder would propagate zero everywhere, impossible for total residue s≠0. Therefore the bridge is precisely the edge which must be loose. The clique remains zero mod q and the two bipartite sides have opposite residues. Put a on the size-r side. The total residue is r a − (r+1)a = −a, so a=q−s and the other side has residue s. Each of these nonzero residues has a unique representative in [0,q]. The bipartite excess is r(q−s)+(r+1)s = rq+s. The r+2 clique vertices can each add either 0 or q independently without changing any bridge or internal residue. This gives exactly the listed masses. At all other permissible masses a one-edge repair is impossible; no claim is made about the exact cost there.
