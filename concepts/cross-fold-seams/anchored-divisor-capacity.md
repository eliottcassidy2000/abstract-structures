# Keep named vertices before folding

A reflection symmetry by itself gives an occupancy bound. Marking vertices first can lower that bound without changing the count of marks. In the Erdős–Straus two-move residue graph, divisor complementation projects to an axis reflection of a two-sheet cycle. Layers of equal distance from that axis are closed under the fold, have at most four vertices, and meet only consecutive layers. Keep the named anchors in each local state and optimize total independent occupancy by a path recurrence.

**Hostile test:** for the row p=37, x=12, the sets {1,2,6} and {1,3,4} are both independent and complement-invariant marks of size three, but give capacities three and five respectively. The divisor cloud has five residues and carries the first mark.

This is the same order of operations as [across-fold seams](README.md): retain the comparison address before taking a quotient. It is an exact local row certificate, not a way to force a row on every prime. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/1e8fc2e65f5676530df816e40502ad5edbe82f5e/research/erdos242_anchored_complement_fold_path_capacity_erdos_20261214.md).
