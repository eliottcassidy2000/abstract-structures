# Tetrahedral route parity versus named seams

**Carrier and mark.** In the two-tight case of a nine-clock tree, mark the tight pair of Petersen deletions. The remaining four labels form a tetrahedron. Each of its three opposite-edge pairings is one contracted core vertex, acting by a fixed-point-free involution on the four labels.

**Move and read.** Two double attachments join different pairs of core vertices. Their missing routes are distinct. Six single attachments independently name routes; the leaf supplies two more labels. Read each label's mark count modulo two.

**Defect.** Every even parity word on the four remaining labels has the same probability, even conditional on the two missing routes. The named pair is not recovered: under the uniform tree prior even the complete noiseless parity word gives optimal guessing probability 31/120. The obstruction comes before any fault budget. More redundant reads of the same parity cannot address it.

**Composition and scope.** Compare the [missing-color edge-read model](odd-cycle-missing-color-triangle-petersen-fault-reads.md), where named *edge* bits can distinguish the target, and [exact versus noisy traces](../concepts/exact-vs-noisy-traces/README.md), where injectivity must be checked before pricing errors. The three tetrahedral directions here are actual matchings, not an identification of the degree-two Moore cycle with a Platonic skeleton. [Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/004afb5c9bb9cc3c0e6a08e85efb0e6fcf067b76/research/paley-nine-two-tight-petersen-seams-tetrahedral-parity.md).
