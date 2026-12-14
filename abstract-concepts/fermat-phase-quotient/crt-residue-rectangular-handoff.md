# CRT fiber minima turn joint coding into rectangular distance requirements

**Carrier.** Compatible pairs (a,b) with a and b over the same residue. Their fixed-bank Hamming metric is the sum of the two block metrics. The target label is a function of b only.

**Operation.** For each pair of residue classes, minimize the b-distance over pairs with different target labels. The defect from the desired distance is exactly the required lower bound for the entire corresponding Cartesian rectangle of a-address pairs. If the two residues agree, an identical a-label is possible, so any positive diagonal defect is fatal. Sufficiency is addition; necessity glues a minimizing b-pair to whichever a-pair violates its rectangle.

**Failure test.** Averaging distances over all residues loses the short pair in a particular rectangle. Treating the two primes as independent also loses the diagonal obstruction. The phase partition alone does not identify the defect, which changes when physical slots are removed.

**Witness.** At the mixed 68,400-error endpoint, taking out large slots 0, 257, 95373 gives required small distances 45 for adjacent residues and 81 for opposite residues. Including all 21 original small slots, the fixed-large-witness small-bank optimum lies in [162,216]. [Proof, 216-slot list, and standalone replay](https://github.com/eliottcassidy2000/math/blob/d6ec577f3784d603d4b6439ac5d83d4e4c973b36/research/fermat_phase_mixed_endpoint_small_residue_rectangles_20261214.md). This is not the full CRT phase or a primality test.
