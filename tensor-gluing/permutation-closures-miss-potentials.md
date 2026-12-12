# Even all twisted traces miss the boundary potential

After the [two perpendicular folds](perpendicular-seams-square-orbits.md), the difference X of two boards is skew (with zero diagonal), commutes with the reversal J, and is zero on the anti-diagonal. Ask whether all closed reductions tr(PX), with P any permutation matrix, can repair the missing comparison. Over the integers, and in fact over any commutative coefficient ring with the undoubled axis convention, there is an exact answer.

**Kernel.** The common kernel of every permutation closure on hidden differences consists of
```
X_ij = u_i − u_j,   u_i = u_r(i).
```
The potentials u are determined modulo adding a common constant. Thus the kernel is free of rank ceil(n/2)−1: one boundary potential per reflection orbit minus the choice of origin. The reason is topological. A permutation closure sums edge values around disjoint directed cycles. A potential difference telescopes on every closed cycle, including cycles with a twisted registration.

**Proof and small bank.** Take an anchor a. A permutation that cyclically permutes a,i,j and fixes every other port reads the signed triangle sum X_ai+X_ij+X_ja (use the inverse convention for P if necessary). Vanishing on these anchored triangles says X_ij=u_i−u_j with u_i=X_ia. Anti-diagonal vanishing forces u_i=u_r(i). Conversely every such gradient satisfies both folds and vanishes on all permutation closures. This argument uses neither division nor averaging. If the triangles are nonzero, they determine X up to the same potential. To finish, read one open arc from the anchor to a representative of each other mirror orbit; mirror partners are filled by the anti-diagonal relation. Those ceil(n/2)−1 open marked reads are sufficient, and that many scalar linear reads are necessary over Q even after all possible closures. The integer decoder simply subtracts triangle readings and uses the chosen anchored arcs.

**Physical binary witness.** Choose two nonempty groups of mirror orbits, give their ports potentials 0 and 1, and form A by putting a 1 just on arcs of value +1 in the potential difference. Let B=Aᵀ. Then A−B is that nonzero gradient. Both boards are legal pairs of binary tilings. All permutation closure counts and both folded sums agree for A and B, but an open arc crossing the two potential classes distinguishes them. Thus the missing comparisons are not an artifact of allowing signed inputs. In particular, increasing closure precision does not recover them.

**Transfer.** Splitting the hidden two-fold register into cycle data and boundary potentials is distinct from its decomposition into two skew sectors, or a limit on how finely the signed reports were read. It gives a precise finite reason to attach open transports as well as return traces to the same proposed arithmetic comparison.
