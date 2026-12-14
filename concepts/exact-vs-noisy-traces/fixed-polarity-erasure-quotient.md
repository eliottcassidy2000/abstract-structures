# Fixed polarity versus a named erasure

**Carrier:** a finite family of shape records, a trusted base trace with doubleton fibers, and raw wires supplied to a single Boolean checksum.

**Map:** a fill mask f picks the idle state of each wire. Replace each projected record x by its observation set B_f(x): x itself, together with all records obtained by resetting one wire to its idle state. Draw a complete bipartite edge constraint between the two observation sets of each collision pair of the base trace.

**Criterion:** a single bit recovers the record without the erased index iff the observation-set graph is bipartite and has no loops. Distinguish this from testing one graph per erased index, or taking the union only over same-index comparisons. If the decoder also loses the index, unequal-index comparisons are required. Prescribing a polarity before taking the quotient can change the graph; it is not just a relabeling of the old quotient.

**Witness:** [exact six-wire cap-14 calculation](https://github.com/eliottcassidy2000/math/blob/0320ff383f3eaa2e30e3d3e02ccee2f09aa0f473/research/fermat_gilbreath_cap14_polarized_blind_erasure_20261214.md). For the 58-label deepest seven-cell Rule 90 trace, literal zero fill needs eight wires, but a fixed default of three ones and three zeros needs six, with a fixed cubic bit and no index anywhere downstream. Exactly two polarities at six wires work. An adversarial replacement bit restores the full Hamming balls, and the distance-two collision pairs then make recovery impossible, even with the entire raw trace.

**Boundary:** this card recovers relative shapes of a capped interior family. It cannot replace consecutive-prime admissibility, transport through an arbitrary predecessor, or an integer height bound at the prime-2 wall.
