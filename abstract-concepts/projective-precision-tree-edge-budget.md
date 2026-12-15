# Projective precision is a prefix-tree edge budget

- **Carrier:** a rank-two coefficient read over a DVR, with a full low-degree register and a nested sequence of high-degree row lattices.
- **Mark:** a primitive projective kernel, with the exact depth to which it must be read. The residue direction by itself can be the same for every requested lift.
- **Move:** lower the degree cutoff or raise the precision. A new allowed kernel can retain a common prefix with the old one, but changing branches has a real cost.
- **Read:** use one representative from each inclusion-minimal cylinder. If all those cylinders are in the same residue direction, retain a second direction for the full basis.
- **Defect:** for an antichain of requested cylinders the least possible maximum precision is the number of edges in their rooted prefix tree. Consecutive changes charge the downward part of the route between leaves. A depth-first schedule pays each edge once.
- **Composition:** fix the distinct cylinders before choosing numerical reads. If the observer instead permits freely recombining stored coordinates, the obstruction need not apply. A fixed-prime coefficient register is not a cross-prime lift.

[Exact rank-two cost and replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ade5d4952d7a2349f270dce996609df067566475/notes/project04-rank-two-fixed-menu-exact-precision-tree.md). Compare [defect projections and the marked dual](../concepts/marked-integral-lattice/defect-projections-and-projective-dual.md), where a single Smith length determines a projective read, and [residue-tree precision](../concepts/residue-tree-precision/README.md), where a missing prefix also changes which descendants are accessible.
