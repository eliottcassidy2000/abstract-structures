# A nonzero Catalan residue defect needs only one signed class

Combine the [central chart lattice](https://github.com/eliottcassidy2000/math/commit/60e90267072410b1916258a46d1659991e5975db) with [shared-shore rounding](https://github.com/eliottcassidy2000/math/commit/6ae69187f100306eaa48165910e8ffbe1e4e630d). This is an exact solution for the *residue-only* loose-edge count when all widths are multiples of C=Catalan(k), and q=2k+1 is prime. Physical width boxes and the chamber still require a separate lift.

Divide widths by C and write their residues x_v mod q. The lattice criterion is exactly x_u+x_v=0 on a tight edge (the columns (k+1,k),(k,k+1) generate the kernel of sum mod q by index q). Prescribe total residue m≠0. The least possible number of loose edges is
```
 min over disjoint A,B with |A|−|B| nonzero mod q of:
  e(A∪B, V\(A∪B)) + e(A) + e(B).
```
In particular the one-vertex cost is optimal exactly when no imbalanced signed subset has a cheaper cut-plus-internal penalty.

To prove the lower bound, partition the nonzero labels of any feasible assignment into opposite pairs {r,−r}. Some pair makes a nonzero contribution to m. Keep only the vertices in that pair's two sign classes A,B, dropping all other labels to zero. Every edge crossing out of A∪B was already loose, as were the edges within A and within B. Now replace r by m/(|A|−|B|) and −r by its opposite. This keeps that penalty, makes all other edges tight, and exactly restores m. Conversely that assignment realizes every admissible term of the displayed minimum. The optimizer thus uses only zero and one opposite pair, rather than all modular labels.

For a connected bipartite shore graph with unequal class sizes mod q there is zero penalty: use the two whole color classes. For a connected nonbipartite graph the minimum is positive, but need not be the minimum degree: attach an unbalanced complete bipartite graph K_(r,r+1) to a clique of order r+2 by a single bridge, with r≥2. The two bipartite classes give nonzero imbalance and one loose bridge, while every vertex has degree at least r. This explains when spreading the defect really beats placing it at one shore, without claiming an unrestricted Erdős #600 construction.


[Exact width lift and unbounded mass obstruction](https://github.com/eliottcassidy2000/math/commit/345bec8f85b61462b6af328afb936ff110155b2a): for a fixed residue assignment, the possible sums in independent width boxes are an exact interval on the common q-step grid, so a pair of aggregate bounds decides the lift. Every box can individually contain all residues and every edge can be arbitrarily deep in the central chamber while low total excess below q forces cost equal to minimum degree. The attached-bipartite-piece example then costs one in the residue model and r after requiring the same total width. This is an obstruction internal to the marked chart, not a result on unrestricted #600.
